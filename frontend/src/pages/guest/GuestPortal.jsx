import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { Heart, Settings } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import Lenis from 'lenis';
import api from '../../services/api';

import Experience3D from './components/Experience3D';
import HeroOverlay from './components/HeroOverlay';
import GreetingOverlay from './components/GreetingOverlay';
import TimelineOverlay from './components/TimelineOverlay';
import VenueReveal from './components/VenueReveal';
import RSVPOverlay from './components/RSVPOverlay';
import GiftPortalOverlay from './components/GiftPortalOverlay';
import AudioGuestbookOverlay from './components/AudioGuestbookOverlay';
import AnnouncementOverlay from './components/AnnouncementOverlay';
import SeatingFinderOverlay from './components/SeatingFinderOverlay';
import LoveStoryGalleryOverlay from './components/LoveStoryGalleryOverlay';
import GalleryOverlay from './components/GalleryOverlay';
import OpeningIntro from './components/OpeningIntro';

export default function GuestPortal() {
  const { token } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [isCartoonMode, setIsCartoonMode] = useState(true);
  
  // Track scroll progress for 3D animations
  const scrollProgress = useRef(0);
  const { scrollYProgress } = useScroll();
  
  // Fade out HTML completely as we approach the bottom so we can watch the box close
  // The final spacer takes up about 10-15% of the total scroll height
  const htmlOpacity = useTransform(scrollYProgress, [0.85, 0.92], [1, 0]);

  useEffect(() => {
    loadData();
  }, [token]);

  useEffect(() => {
    if (!hasStarted) return; // Don't init scrolling until they open the invite

    // Initialize smooth scrolling with Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
      direction: 'vertical', 
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Update our mutable ref so the R3F Canvas can read it without React re-renders
    lenis.on('scroll', ({ progress }) => {
      scrollProgress.current = progress;

      // Play Background Music when guest starts scrolling (box starts opening)
      const audioEl = document.getElementById('portal-bgm');
      if (audioEl && progress > 0.05 && audioEl.paused) {
        audioEl.volume = 0.6;
        audioEl.play().catch(e => console.log('Audio autoplay blocked:', e));
      }
    });

    return () => {
      lenis.destroy();
    };
  }, [hasStarted]);

  const loadData = async () => {
    try {
      const portalData = await api.getGuestPortal(token);
      setData(portalData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingScreen />;
  if (error) return <ErrorScreen message={error} />;
  if (!data) return null;

  return (
    <div
      className={isCartoonMode ? 'cartoon-guest-portal' : ''}
      style={{
        backgroundColor: isCartoonMode ? '#FAF7F2' : '#000000',
        backgroundImage: isCartoonMode
          ? 'radial-gradient(rgba(255, 83, 118, 0.18) 15%, transparent 16%), radial-gradient(rgba(78, 205, 196, 0.18) 15%, transparent 16%)'
          : 'none',
        backgroundSize: '48px 48px',
        backgroundPosition: '0 0, 24px 24px',
        color: isCartoonMode ? '#1C1917' : '#ffffff',
        minHeight: '100vh',
        overflowX: 'hidden',
        overflowY: hasStarted ? 'auto' : 'hidden',
      }}
    >
      {/* Cartoon Theme Floating Toggle Switch */}
      <button
        onClick={() => setIsCartoonMode(!isCartoonMode)}
        className="guest-cartoon-toggle"
        title="Toggle Cartoon / Classic Theme"
      >
        <Settings size={16} /> {isCartoonMode ? 'Cartoon Theme: ON' : 'Classic Theme'}
      </button>
      
      <AnimatePresence>
        {!hasStarted && <OpeningIntro guest={data.guest} onStart={() => setHasStarted(true)} />}
      </AnimatePresence>

      <audio id="portal-bgm" src="/bgm.mp3" loop preload="auto" />

      {/* 3D Background Layer */}
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0, pointerEvents: 'none' }}>
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
          {hasStarted && <Experience3D scrollProgress={scrollProgress} wedding={data.wedding} />}
        </Canvas>
      </div>

      {/* HTML Overlays Layer (Scrollable content) */}
      <motion.div style={{ position: 'relative', zIndex: 10 }}>
        
        {/* Scene 1: Sealed Box */}
        <HeroOverlay wedding={data.wedding} guest={data.guest} />

        {/* Spacer for Scene 2-4 (Box Opens, Card rises and zooms in). 
            This empty space forces the user to scroll down, triggering the 3D animations 
            tied to scrollProgress without any HTML text blocking the view. */}
        <div style={{ height: '150vh', pointerEvents: 'none' }} />

        {/* Scene 5: Personal Greeting (Card is now zoomed in) */}
        <GreetingOverlay wedding={data.wedding} guest={data.guest} />

        {/* Scene 5b: Couple Announcements & Live Guest Cheers */}
        <AnnouncementOverlay wedding={data.wedding} announcements={data.announcements} />

        {/* Scene 5c: Seating Finder */}
        <SeatingFinderOverlay guest={data.guest} tables={data.tables || []} wedding={data.wedding} />

        {/* Scene 6a: Timeline */}
        <TimelineOverlay events={data.events} />

        {/* Scene 6b: Venue Reveal */}
        <VenueReveal events={data.events} />

        {/* Scene 7: RSVP with Wax Seal */}
        <RSVPOverlay events={data.events} rsvps={data.rsvps} token={token} guest={data.guest} onUpdate={loadData} />

        {/* Scene 8: Gift Portal */}
        <GiftPortalOverlay qrCodes={data.paymentQrCodes} />

        {/* Scene 9: Love Story & Pre-Wedding Albums */}
        <LoveStoryGalleryOverlay wedding={data.wedding} albums={data.albums || []} />

        {/* Scene 9b: Audio Guestbook */}
        <AudioGuestbookOverlay wedding={data.wedding} guest={data.guest} />

        {/* Scene 9b: Gallery */}
        <GalleryOverlay wedding={data.wedding} guest={data.guest} />

        {/* Scene 10: Closing Message */}
        <section style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem' }}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              background: '#FFFFFF',
              border: '3.5px solid #1C1917',
              borderRadius: '24px',
              padding: '3rem 2.5rem',
              boxShadow: '6px 6px 0px #1C1917, 0 15px 35px rgba(0,0,0,0.06)',
              maxWidth: '520px',
              width: '100%',
              fontFamily: "'Fredoka', 'Outfit', sans-serif",
            }}
          >
            <h2 style={{ fontSize: '3rem', fontWeight: 800, color: '#FF5376', marginBottom: '0.5rem' }}>
              Thank You
            </h2>
            <p style={{ fontSize: '1.15rem', fontWeight: 700, color: '#1C1917' }}>
              For Being Part Of Our Story
            </p>
          </motion.div>
        </section>
        
        {/* Spacer for Scene 10 (Camera zooms out, Box closes) */}
        <div style={{ height: '150vh', pointerEvents: 'none' }} />

      </motion.div>
    </div>
  );
}

function LoadingScreen() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000' }}>
      <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1.5 }}>
        <Heart size={48} color="#d4af37" fill="#d4af37" />
      </motion.div>
    </div>
  );
}

function ErrorScreen({ message }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000', textAlign: 'center', padding: '2rem' }}>
      <div>
        <Heart size={48} color="rgba(255,255,255,0.2)" style={{ marginBottom: '1rem' }} />
        <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: '1rem', color: '#fff' }}>Invitation Not Found</h2>
        <p style={{ color: 'rgba(255,255,255,0.6)' }}>{message}</p>
      </div>
    </div>
  );
}
