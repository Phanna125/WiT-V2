import { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Hero3D from '../components/Hero3D';
import GuestPhoneMockup from '../components/GuestPhoneMockup';
import Navbar from '../components/Navbar';
import FounderPortrait from '../components/FounderPortrait';
import { 
  ArrowRight, ShieldCheck, Zap, Palette,  
  Smartphone, Apple, Play, Plus, CheckCircle2,
  LayoutGrid, ArrowDown, MapPin, Heart
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const scrollRef = useRef();

  // Setup Lenis Smooth Scroll & Scroll Listener
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0, 0);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      lenis.destroy();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  // Custom 8-pointed star SVG component matching flowty reference
  const CustomStar = () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle', margin: '0 8px', color: '#ffffff' }}>
      <line x1="12" y1="2" x2="12" y2="22"></line>
      <line x1="2" y1="12" x2="22" y2="12"></line>
      <line x1="5" y1="5" x2="19" y2="19"></line>
      <line x1="19" y1="5" x2="5" y2="19"></line>
    </svg>
  );

  return (
    <div ref={scrollRef} style={{ background: 'radial-gradient(circle at 80% 50%, rgba(129, 140, 248, 0.15) 0%, rgba(0, 0, 0, 0) 65%), #000000', color: '#ffffff', minHeight: '100vh', overflowX: 'hidden', position: 'relative' }}>
      
      {/* Brand logo at top right of the landing page */}
      <div style={{ position: 'absolute', top: '40px', right: '5%', zIndex: 100, fontSize: '1.5rem', fontWeight: '800', fontFamily: 'var(--font-display)', color: '#ffffff' }}>
        WiT
      </div>

      {/* Floating Responsive Navigation Pill (Shrinks to 'W' circle on scroll) */}
      <div style={{
        position: 'fixed',
        bottom: '30px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(255, 255, 255, 0.85)',
        color: '#000000',
        borderRadius: '100px',
        padding: isScrolled ? '12px' : '6px 6px 6px 20px',
        width: isScrolled ? '56px' : '340px',
        height: '56px',
        transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
        backdropFilter: 'blur(10px)',
        overflow: 'hidden',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        pointerEvents: 'auto'
      }}>
        {/* Left Side Hamburger icon, hides on scroll */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          opacity: isScrolled ? 0 : 1,
          transform: isScrolled ? 'translateX(-20px)' : 'translateX(0)',
          transition: 'all 0.3s ease',
          pointerEvents: isScrolled ? 'none' : 'auto'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', cursor: 'pointer' }}>
            <div style={{ width: '18px', height: '2px', backgroundColor: '#000000' }} />
            <div style={{ width: '18px', height: '2px', backgroundColor: '#000000' }} />
          </div>
        </div>

        {/* Center Logo 'W', persistent but recentered */}
        <div style={{
          position: 'absolute',
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: '1.25rem',
          fontWeight: '800',
          fontFamily: 'var(--font-display)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '40px',
          height: '40px',
        }}>
          W
        </div>

        {/* Right Side button, hides on scroll */}
        <button onClick={() => navigate('/register')} style={{
          backgroundColor: '#000000',
          color: '#ffffff',
          border: 'none',
          borderRadius: '100px',
          padding: '10px 24px',
          fontSize: '0.9rem',
          fontWeight: '600',
          cursor: 'pointer',
          opacity: isScrolled ? 0 : 1,
          transform: isScrolled ? 'translateX(20px)' : 'translateX(0)',
          transition: 'all 0.3s ease',
          pointerEvents: isScrolled ? 'none' : 'auto',
          whiteSpace: 'nowrap'
        }}>
          Get Started
        </button>
      </div>

      {/* 3D Background Canvas */}
      <Hero3D />

      {/* Scroll Sections */}
      <div className="scroll-sections" style={{ position: 'relative', zIndex: 10, pointerEvents: 'none' }}>
        
        {/* Section 1: Hero */}
        <section id="section-hero" className="container" style={{ height: '150vh', display: 'flex', alignItems: 'center', pointerEvents: 'auto', position: 'relative' }}>
          
          <div style={{ flex: '1 1 500px', maxWidth: '600px' }}>
            <motion.h1 initial="hidden" animate="visible" variants={fadeUp} style={{ fontSize: '5rem', fontWeight: '800', lineHeight: '1.05', letterSpacing: '-0.04em', fontFamily: 'var(--font-display)', color: '#ffffff', marginBottom: '2rem' }}>
              Silence Your<br />
              Wedding <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem', verticalAlign: 'middle' }}>
                <CustomStar /> Noise
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#222222', color: '#888888', fontSize: '0.8rem', verticalAlign: 'middle', marginLeft: '12px' }}>✕</span>
            </motion.h1>

            <motion.p initial="hidden" animate="visible" variants={fadeUp} style={{ fontSize: '1.15rem', color: '#a1a1aa', marginBottom: '2.5rem', lineHeight: 1.6, maxWidth: '480px', fontFamily: 'var(--font-body)' }}>
              Plan moves better when structure and calm take turns. Block planning noise and find your rhythm with WiT — a minimalist wedding orchestration companion.
            </motion.p>

            <motion.div initial="hidden" animate="visible" variants={fadeUp} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
              <button onClick={() => navigate('/register')} style={{ background: '#e2e2e9', color: '#000000', padding: '12px 32px', borderRadius: '50px', fontSize: '1rem', fontWeight: '600', border: 'none', cursor: 'pointer', transition: 'transform 0.2s' }} onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'} onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
                Get Started
              </button>

              <button style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.15)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.05)', color: '#ffffff', cursor: 'pointer', transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'} onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}>
                <LayoutGrid size={20} />
              </button>

              <button onClick={() => {
                document.getElementById('section-feature-1').scrollIntoView({ behavior: 'smooth' });
              }} style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.15)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.05)', color: '#ffffff', cursor: 'pointer', transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'} onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}>
                <ArrowDown size={20} />
              </button>
            </motion.div>
            
            <motion.span initial="hidden" animate="visible" variants={fadeUp} style={{ fontSize: '0.85rem', color: '#525666' }}>
              * Free planning toolkit
            </motion.span>
          </div>


        </section>

        {/* Section 2: Feature 1 (Interactive Seating / Stress Reducer) */}
        <section id="section-feature-1" className="container" style={{ height: '250vh', display: 'flex', alignItems: 'center', pointerEvents: 'auto' }}>
          <div style={{ flex: '1 1 500px', maxWidth: '600px' }}>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp}>
              <h2 style={{ fontSize: '5rem', fontWeight: '800', lineHeight: '1.05', letterSpacing: '-0.04em', fontFamily: 'var(--font-display)', color: '#ffffff', marginBottom: '1.5rem' }}>
                Eliminate Planning<br />
                Stress
              </h2>
              <p style={{ color: '#a1a1aa', fontSize: '1.15rem', lineHeight: 1.6, marginBottom: '2.5rem', maxWidth: '480px', fontFamily: 'var(--font-body)' }}>
                Drag and drop guests effortlessly. Visual layouts designed to eliminate the stress of table assignments and guest list management.
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.15)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.05)', color: '#ffffff', cursor: 'pointer' }}>
                  <LayoutGrid size={20} />
                </button>
                <button onClick={() => {
                  document.getElementById('section-feature-2').scrollIntoView({ behavior: 'smooth' });
                }} style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.15)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.05)', color: '#ffffff', cursor: 'pointer' }}>
                  <ArrowDown size={20} />
                </button>
              </div>
            </motion.div>
          </div>
          <div style={{ flex: '1 1 500px' }}></div>
        </section>

        {/* Section 3: Feature 2 (Monitor Expenses / Budget Anxiety) */}
        <section id="section-feature-2" className="container feature-budget-section" style={{ height: '250vh', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(360px, 1fr)', gridTemplateRows: '1fr', alignItems: 'start', pointerEvents: 'auto', position: 'relative', paddingTop: '8vh', paddingBottom: '8vh' }}>
          <div className="feature-budget-ambient" aria-hidden="true" />
          
          <div style={{ gridColumn: 1, gridRow: 1, alignSelf: 'start', display: 'flex', flexDirection: 'column', gap: '3.75rem', maxWidth: '720px' }}>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} className="feature-budget-title" style={{ display: 'flex', alignItems: 'flex-start', gap: '2rem' }}>
              <h2 style={{ fontSize: 'clamp(4.75rem, 6vw, 6.25rem)', fontWeight: '800', lineHeight: '1.04', fontFamily: 'var(--font-display)', color: '#ffffff', margin: 0, whiteSpace: 'nowrap' }}>
                Silence Budget<br />Anxiety
              </h2>
              <div className="feature-budget-mark" style={{ alignSelf: 'flex-end', marginBottom: '1rem' }}>
                W
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} className="feature-budget-copy">
              <p style={{ color: '#b0b2bd', fontSize: '1.35rem', lineHeight: 1.45, marginBottom: '2.5rem', fontFamily: 'var(--font-body)' }}>
                Track expenses, payments, and contributor progress in real-time. Link RSVPs directly to per-head estimates so you always know where every dollar goes.
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="feature-orb-button" aria-label="Open feature overview">
                  <LayoutGrid size={26} />
                </button>
                <button onClick={() => {
                  document.getElementById('section-feature-3').scrollIntoView({ behavior: 'smooth' });
                }} className="feature-orb-button feature-orb-button--large" aria-label="Scroll to guest section">
                  <ArrowDown size={28} />
                </button>
              </div>
            </motion.div>
          </div>

          <div style={{ gridColumn: 2, gridRow: 1 }}></div>
        </section>

        {/* Section 4: Feature 3 (Guest View Dashboard) */}
        <section id="section-feature-3" className="container feature-guest-section" style={{ minHeight: '150vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '5rem', pointerEvents: 'auto', position: 'relative', padding: '15vh 0' }}>
          <div className="feature-guest-ambient" aria-hidden="true" />
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '3rem', width: '100%', maxWidth: '800px', zIndex: 2 }}>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} className="feature-guest-title" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <div className="feature-guest-mark" style={{ background: 'linear-gradient(145deg, #ffffff, #ffd1dc)', color: '#2c181c', marginBottom: '1rem' }}>
                G
              </div>
              <h2 style={{ fontSize: 'clamp(4.75rem, 6vw, 6.25rem)', fontWeight: '800', lineHeight: '1.04', fontFamily: 'var(--font-display)', color: '#ffffff', margin: 0 }}>
                Guests Feel<br />Guided
              </h2>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} className="feature-guest-copy" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
              <p style={{ color: '#b0b2bd', fontSize: '1.35rem', lineHeight: 1.45, marginBottom: '2.5rem', fontFamily: 'var(--font-body)' }}>
                Give every guest one calm place for RSVP details, schedules, directions, photos, and updates without message threads or confusion.
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="feature-orb-button" aria-label="Open guest experience overview" style={{ borderColor: 'rgba(255, 179, 193, 0.25)', background: 'rgba(255, 179, 193, 0.05)' }}>
                  <LayoutGrid size={26} style={{ color: '#ffb3c1' }} />
                </button>
                <button onClick={() => {
                  document.getElementById('founder-section').scrollIntoView({ behavior: 'smooth' });
                }} className="feature-orb-button feature-orb-button--large" aria-label="Scroll to founder section" style={{ borderColor: 'rgba(255, 179, 193, 0.25)' }}>
                  <ArrowDown size={28} style={{ color: '#ffb3c1' }} />
                </button>
              </div>
            </motion.div>
          </div>

          <div className="feature-guest-mockup-wrapper" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative', width: '100%', zIndex: 1 }}>
            <div style={{ position: 'relative' }}>
              {/* Floating Cards */}
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="floating-card-guest floating-card-1"
              >
                <CheckCircle2 size={16} style={{ color: '#ffb3c1' }} />
                <span>RSVP sent</span>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="floating-card-guest floating-card-2"
              >
                <MapPin size={16} style={{ color: '#d4af37' }} />
                <span>Venue saved</span>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="floating-card-guest floating-card-3"
              >
                <Heart size={16} fill="#ffb3c1" stroke="none" />
                <span>Gift received</span>
              </motion.div>

              <GuestPhoneMockup />
            </div>
          </div>
        </section>

      </div>

      {/* CROSS-PLATFORM SECTION */}
      <section id="section-cross-platform" style={{ position: 'relative', width: '100%', overflow: 'hidden', padding: '15vh 0', backgroundColor: '#000000', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        
        {/* Premium Ambient Glow */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '80vw',
          height: '80vw',
          maxWidth: '1000px',
          maxHeight: '1000px',
          background: 'radial-gradient(circle, rgba(255, 179, 193, 0.08) 0%, rgba(212, 175, 55, 0.03) 40%, rgba(0,0,0,0) 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
          zIndex: 0
        }} />

        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '4rem', zIndex: 1, position: 'relative' }}>
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} style={{ maxWidth: '800px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="feature-guest-mark" style={{ background: 'linear-gradient(145deg, #ffffff, #ffd1dc)', color: '#2c181c', marginBottom: '1.5rem', width: '32px', height: '32px', fontSize: '0.9rem' }}>
              W
            </div>
            <h2 style={{ fontSize: 'clamp(3.5rem, 5vw, 5.5rem)', fontWeight: '800', lineHeight: '1.05', letterSpacing: '-0.03em', fontFamily: 'var(--font-display)', color: '#ffffff', marginBottom: '1.5rem' }}>
              Orchestrate from<br />Anywhere
            </h2>
            <p style={{ color: '#b0b2bd', fontSize: '1.25rem', lineHeight: 1.5, fontFamily: 'var(--font-body)', maxWidth: '600px', margin: '0 auto' }}>
              Your entire wedding plan, perfectly synced across all your devices. From deep planning on the web to quick glances on your wrist.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: '3rem', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            background: 'linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.01))',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '32px',
            padding: '4rem',
            width: '100%',
            maxWidth: '900px',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            boxShadow: '0 30px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)'
          }}>
            {/* Left side: Text & Buttons */}
            <div style={{ flex: '1 1 300px', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <p style={{ color: '#ffffff', fontSize: '1.35rem', lineHeight: '1.5', fontFamily: 'var(--font-body)', fontWeight: '400' }}>
                An elegant companion designed for deep, distraction-free wedding orchestration.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <button className="feature-orb-button" style={{ width: 'auto', padding: '0 1.5rem', borderRadius: '100px', gap: '0.75rem', borderColor: 'rgba(255, 179, 193, 0.3)', background: 'rgba(255, 179, 193, 0.05)' }}>
                  <Apple size={20} style={{ color: '#ffb3c1' }} /> 
                  <span style={{ fontSize: '1rem', fontWeight: '600', color: '#ffffff' }}>iOS App</span>
                </button>
                <button className="feature-orb-button" style={{ width: 'auto', padding: '0 1.5rem', borderRadius: '100px', gap: '0.75rem', borderColor: 'rgba(255, 255, 255, 0.15)', background: 'rgba(255, 255, 255, 0.03)' }}>
                  <Play size={16} fill="#ffffff" /> 
                  <span style={{ fontSize: '1rem', fontWeight: '600', color: '#ffffff' }}>Android</span>
                </button>
              </div>
            </div>

            {/* Right side: Apple Watch Mockup */}
            <div style={{
              flex: '0 0 auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative'
            }}>
              {/* Watch Outer Case */}
              <div style={{
                width: '120px',
                height: '150px',
                borderRadius: '36px',
                border: '4px solid #333336',
                backgroundColor: '#000000',
                boxShadow: '0 20px 40px rgba(0,0,0,0.5), inset 0 0 15px rgba(255,255,255,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                position: 'relative',
                transform: 'rotate(5deg)'
              }}>
                {/* Watch Crown */}
                <div style={{ width: '6px', height: '22px', backgroundColor: '#333336', position: 'absolute', right: '-10px', top: '25%', borderRadius: '3px', boxShadow: 'inset -1px 0 2px rgba(255,255,255,0.2)' }} />
                
                {/* Watch face */}
                <span style={{ fontSize: '0.75rem', color: '#ffb3c1', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>DAYS TO</span>
                <span style={{ fontSize: '3rem', fontWeight: '800', color: '#ffffff', lineHeight: '1', fontFamily: 'var(--font-display)' }}>37</span>
                <span style={{ fontSize: '0.65rem', color: '#d4af37', marginTop: '6px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>WiT Watch</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOUNDER SECTION */}
      <section id="founder-section" style={{ position: 'relative', width: '100%', overflow: 'hidden', padding: '15vh 0', backgroundColor: '#0a0a0a', borderTop: '1px solid #27272a' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} style={{ order: 1 }}>
            <motion.h3 variants={fadeUp} style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#71717a', marginBottom: '1.5rem', fontWeight: '600' }}>
              The Vision
            </motion.h3>
            <motion.h2 variants={fadeUp} style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '2.5rem', lineHeight: 1.2, color: '#ffffff', letterSpacing: '-0.02em' }}>
              "We wanted to build something that felt less like software, and more like architecture."
            </motion.h2>
            <motion.p variants={fadeUp} style={{ fontSize: '1.1rem', color: '#a1a1aa', maxWidth: '400px', fontWeight: '500' }}>
              — Phal Phanna, Founder & Lead Engineer
            </motion.p>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, ease: 'easeOut' }} style={{ order: 2 }}>
            <FounderPortrait />
          </motion.div>

        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ position: 'relative', zIndex: 10, background: '#000000', color: '#ffffff', padding: '5rem 0 2rem', borderTop: '1px solid #27272a' }}>
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', marginBottom: '3rem' }}>
            <div style={{ flex: '1 1 300px' }}>
              <h3 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '1rem', letterSpacing: '-0.03em' }}>
                WiT<span style={{ color: '#71717a' }}>.</span>
              </h3>
              <p style={{ color: '#a1a1aa', lineHeight: 1.6, maxWidth: '350px' }}>
                Modern Wedding Architecture. Plan, manage, and celebrate your perfect day with uncompromising design.
              </p>
            </div>
            <div style={{ flex: '0 1 150px' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem', color: '#ffffff' }}>Account</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <Link to="/login" style={{ color: '#a1a1aa', textDecoration: 'none', fontSize: '0.9rem' }}>Login</Link>
                <Link to="/register" style={{ color: '#a1a1aa', textDecoration: 'none', fontSize: '0.9rem' }}>Register</Link>
              </div>
            </div>
          </div>
          <div style={{ borderTop: '1px solid #27272a', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <p style={{ color: '#71717a', fontSize: '0.85rem' }}>© 2026 WiT. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
