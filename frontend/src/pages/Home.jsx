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
  LayoutGrid, ArrowDown, MapPin, Heart, Sparkles, Crown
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

  return (
    <div
      ref={scrollRef}
      style={{
        backgroundColor: '#FFF0F5', // Soft Blush Pink Porcelain Background
        backgroundImage:
          'radial-gradient(rgba(255, 83, 118, 0.22) 15%, transparent 16%), radial-gradient(rgba(255, 209, 102, 0.2) 15%, transparent 16%)',
        backgroundSize: '48px 48px',
        backgroundPosition: '0 0, 24px 24px',
        color: '#1C1917',
        minHeight: '100vh',
        overflowX: 'hidden',
        position: 'relative',
        fontFamily: "'Fredoka', 'Outfit', sans-serif",
      }}
    >
      {/* Animated Floating Pink Cartoon Blobs */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
        <motion.div
          animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
          transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '8%',
            left: '5%',
            width: '280px',
            height: '280px',
            borderRadius: '50%',
            background: 'rgba(255, 101, 132, 0.15)',
            filter: 'blur(30px)',
          }}
        />
        <motion.div
          animate={{ y: [0, 35, 0], x: [0, -25, 0] }}
          transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            bottom: '12%',
            right: '8%',
            width: '350px',
            height: '350px',
            borderRadius: '50%',
            background: 'rgba(255, 209, 102, 0.18)',
            filter: 'blur(40px)',
          }}
        />
      </div>

      <Navbar />

      {/* Floating Responsive Pink Navigation Pill */}
      <div
        style={{
          position: 'fixed',
          bottom: '30px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: '#FFFFFF',
          color: '#1C1917',
          border: '3.5px solid #1C1917',
          boxShadow: '5px 5px 0px #1C1917',
          borderRadius: '100px',
          padding: isScrolled ? '12px' : '6px 6px 6px 20px',
          width: isScrolled ? '56px' : '340px',
          height: '56px',
          transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
          pointerEvents: 'auto',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            opacity: isScrolled ? 0 : 1,
            transform: isScrolled ? 'translateX(-20px)' : 'translateX(0)',
            transition: 'all 0.3s ease',
            pointerEvents: isScrolled ? 'none' : 'auto',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', cursor: 'pointer' }}>
            <div style={{ width: '18px', height: '3px', backgroundColor: '#FF5376', borderRadius: '2px' }} />
            <div style={{ width: '18px', height: '3px', backgroundColor: '#FF5376', borderRadius: '2px' }} />
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)',
            fontSize: '1.25rem',
            fontWeight: '800',
            fontFamily: "'Fredoka', sans-serif",
            color: '#FF5376',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '40px',
            height: '40px',
          }}
        >
          W
        </div>

        <button
          onClick={() => navigate('/register')}
          className="btn btn-primary"
          style={{
            padding: '8px 18px',
            fontSize: '0.85rem',
            opacity: isScrolled ? 0 : 1,
            transform: isScrolled ? 'translateX(20px)' : 'translateX(0)',
            transition: 'all 0.3s ease',
          }}
        >
          Get Started
        </button>
      </div>

      {/* 3D Background Canvas */}
      <Hero3D />

      {/* Scroll Sections */}
      <div className="scroll-sections" style={{ position: 'relative', zIndex: 10, pointerEvents: 'none' }}>
        {/* Section 1: Hero */}
        <section
          id="section-hero"
          className="container"
          style={{ height: '140vh', display: 'flex', alignItems: 'center', pointerEvents: 'auto', position: 'relative' }}
        >
          <div style={{ flex: '1 1 500px', maxWidth: '640px' }}>
            {/* Pink Highlight Pill */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: '#FF6584',
                color: '#FFFFFF',
                border: '2.5px solid #1C1917',
                boxShadow: '3px 3px 0px #1C1917',
                borderRadius: '9999px',
                padding: '6px 16px',
                marginBottom: '1.5rem',
                fontSize: '0.85rem',
                fontWeight: 800,
              }}
            >
              <Crown size={16} /> Pink Cartoon Edition
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              style={{
                fontSize: '4.75rem',
                fontWeight: '800',
                lineHeight: '1.05',
                letterSpacing: '-0.02em',
                fontFamily: "'Fredoka', sans-serif",
                color: '#1C1917',
                marginBottom: '1.5rem',
              }}
            >
              Silence Your<br />
              Wedding{' '}
              <span
                style={{
                  background: '#FFD166',
                  border: '3.5px solid #1C1917',
                  boxShadow: '4px 4px 0px #1C1917',
                  borderRadius: '18px',
                  padding: '2px 16px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  verticalAlign: 'middle',
                  color: '#1C1917',
                }}
              >
                <Sparkles size={30} color="#FF5376" /> Noise
              </span>
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              style={{
                fontSize: '1.2rem',
                color: '#4A4A4A',
                marginBottom: '2rem',
                lineHeight: 1.6,
                maxWidth: '520px',
                fontWeight: 600,
              }}
            >
              Plan moves better when structure and calm take turns. Block planning noise and find your rhythm with WiT — a modern pink wedding orchestration companion.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}
            >
              <button
                className="btn btn-primary"
                onClick={() => navigate('/register')}
                style={{
                  fontSize: '1.05rem',
                  padding: '12px 34px',
                  background: 'linear-gradient(135deg, #FF6584 0%, #FF4757 100%)',
                }}
              >
                Get Started Now <ArrowRight size={18} />
              </button>

              <button
                className="btn btn-secondary"
                style={{ width: '48px', height: '48px', padding: 0, borderRadius: '50%', justifyContent: 'center' }}
              >
                <LayoutGrid size={20} />
              </button>

              <button
                className="btn btn-secondary"
                onClick={() => {
                  document.getElementById('section-feature-1').scrollIntoView({ behavior: 'smooth' });
                }}
                style={{ width: '48px', height: '48px', padding: 0, borderRadius: '50%', justifyContent: 'center' }}
              >
                <ArrowDown size={20} />
              </button>
            </motion.div>

            <motion.span initial="hidden" animate="visible" variants={fadeUp} style={{ fontSize: '0.85rem', fontWeight: 700, color: '#78716C' }}>
              * Complete Pink Cartoon Planning Toolkit Included
            </motion.span>
          </div>
        </section>

        {/* Section 2: Feature 1 */}
        <section
          id="section-feature-1"
          className="container"
          style={{ height: '220vh', display: 'flex', alignItems: 'center', pointerEvents: 'auto' }}
        >
          <div style={{ flex: '1 1 500px', maxWidth: '600px' }}>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-10%' }} variants={fadeUp}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#FFE5EC',
                  border: '2px solid #1C1917',
                  borderRadius: '10px',
                  padding: '4px 12px',
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  color: '#FF5376',
                  marginBottom: '1rem',
                }}
              >
                <Heart size={14} fill="#FF5376" /> Stress-Free Floorplans
              </div>
              <h2
                style={{
                  fontSize: '4.25rem',
                  fontWeight: '800',
                  lineHeight: '1.08',
                  letterSpacing: '-0.02em',
                  fontFamily: "'Fredoka', sans-serif",
                  color: '#1C1917',
                  marginBottom: '1.5rem',
                }}
              >
                Eliminate Planning<br />
                <span style={{ color: '#FF5376' }}>Stress</span>
              </h2>
              <p style={{ color: '#4A4A4A', fontSize: '1.15rem', lineHeight: 1.6, marginBottom: '2.25rem', maxWidth: '480px', fontWeight: 600 }}>
                Drag and drop guests effortlessly in 60fps smoothness. Visual 2D floorplan layouts designed to eliminate table assignment headaches.
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button
                  className="btn btn-secondary"
                  style={{ width: '48px', height: '48px', padding: 0, borderRadius: '50%', justifyContent: 'center' }}
                >
                  <LayoutGrid size={20} />
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    document.getElementById('section-feature-2').scrollIntoView({ behavior: 'smooth' });
                  }}
                  style={{ width: '48px', height: '48px', padding: 0, borderRadius: '50%', justifyContent: 'center' }}
                >
                  <ArrowDown size={20} />
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Section 3: Feature 2 */}
        <section
          id="section-feature-2"
          className="container"
          style={{ height: '220vh', display: 'flex', alignItems: 'center', pointerEvents: 'auto' }}
        >
          <div style={{ flex: '1 1 500px', maxWidth: '600px' }}>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-10%' }} variants={fadeUp}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#FFD166',
                  border: '2px solid #1C1917',
                  borderRadius: '10px',
                  padding: '4px 12px',
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  color: '#1C1917',
                  marginBottom: '1rem',
                }}
              >
                <Zap size={14} /> Smart Expense Tracker
              </div>
              <h2
                style={{
                  fontSize: '4.25rem',
                  fontWeight: '800',
                  lineHeight: '1.08',
                  letterSpacing: '-0.02em',
                  fontFamily: "'Fredoka', sans-serif",
                  color: '#1C1917',
                  marginBottom: '1.5rem',
                }}
              >
                Silence Budget<br />
                <span style={{ color: '#FF5376' }}>Anxiety</span>
              </h2>
              <p style={{ color: '#4A4A4A', fontSize: '1.15rem', lineHeight: 1.6, marginBottom: '2.25rem', maxWidth: '480px', fontWeight: 600 }}>
                Track expenses, payments, and contributor progress in real-time. Link RSVPs directly to per-head estimates so you always stay on budget.
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button
                  className="btn btn-secondary"
                  style={{ width: '48px', height: '48px', padding: 0, borderRadius: '50%', justifyContent: 'center' }}
                >
                  <LayoutGrid size={20} />
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    document.getElementById('section-feature-3').scrollIntoView({ behavior: 'smooth' });
                  }}
                  style={{ width: '48px', height: '48px', padding: 0, borderRadius: '50%', justifyContent: 'center' }}
                >
                  <ArrowDown size={20} />
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Section 4: Feature 3 */}
        <section
          id="section-feature-3"
          className="container"
          style={{ minHeight: '130vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '4rem', pointerEvents: 'auto', padding: '10vh 0' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '2rem', width: '100%', maxWidth: '750px', zIndex: 2 }}>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-10%' }} variants={fadeUp}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#FFE5EC',
                  border: '2px solid #1C1917',
                  borderRadius: '10px',
                  padding: '4px 14px',
                  fontSize: '0.85rem',
                  fontWeight: 800,
                  color: '#FF5376',
                  marginBottom: '1rem',
                }}
              >
                <Sparkles size={16} /> Guest Portal Experience
              </div>
              <h2
                style={{
                  fontSize: '4.25rem',
                  fontWeight: '800',
                  lineHeight: '1.08',
                  letterSpacing: '-0.02em',
                  fontFamily: "'Fredoka', sans-serif",
                  color: '#1C1917',
                  marginBottom: '1rem',
                }}
              >
                Guests Feel <span style={{ color: '#FF5376' }}>Guided</span>
              </h2>
              <p style={{ color: '#4A4A4A', fontSize: '1.15rem', lineHeight: 1.6, maxWidth: '540px', margin: '0 auto', fontWeight: 600 }}>
                Give every guest one calm pink portal for RSVP details, schedules, directions, photos, and voice messages.
              </p>
            </motion.div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative', width: '100%', zIndex: 1 }}>
            <GuestPhoneMockup />
          </div>
        </section>
      </div>

      {/* CROSS-PLATFORM SECTION */}
      <section
        id="section-cross-platform"
        style={{
          position: 'relative',
          width: '100%',
          overflow: 'hidden',
          padding: '10vh 0',
          backgroundColor: '#FFFFFF',
          borderTop: '3.5px solid #1C1917',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '3rem', zIndex: 1, position: 'relative' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-10%' }} variants={fadeUp} style={{ maxWidth: '750px' }}>
            <h2
              style={{
                fontSize: '3.75rem',
                fontWeight: '800',
                lineHeight: '1.08',
                letterSpacing: '-0.02em',
                fontFamily: "'Fredoka', sans-serif",
                color: '#1C1917',
                marginBottom: '1rem',
              }}
            >
              Orchestrate from <span style={{ color: '#FF5376' }}>Anywhere</span>
            </h2>
            <p style={{ color: '#4A4A4A', fontSize: '1.15rem', lineHeight: 1.6, maxWidth: '580px', margin: '0 auto', fontWeight: 600 }}>
              Your entire wedding plan, perfectly synced across all your devices in vibrant pink design.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-10%' }}
            variants={fadeUp}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '2rem',
              justifyContent: 'center',
              alignItems: 'center',
              background: '#FFF0F5',
              border: '3.5px solid #1C1917',
              borderRadius: '24px',
              padding: '3rem',
              width: '100%',
              maxWidth: '840px',
              boxShadow: '6px 6px 0px #1C1917, 0 15px 35px rgba(0,0,0,0.05)',
            }}
          >
            <div style={{ flex: '1 1 280px', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <p style={{ color: '#1C1917', fontSize: '1.25rem', lineHeight: '1.5', fontWeight: 700 }}>
                A playful, powerful pink companion for distraction-free wedding orchestration.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Apple size={18} /> iOS App
                </button>
                <button className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Play size={16} /> Android
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOUNDER SECTION */}
      <section
        id="founder-section"
        style={{
          position: 'relative',
          width: '100%',
          overflow: 'hidden',
          padding: '10vh 0',
          backgroundColor: '#FFF0F5',
          borderTop: '3.5px solid #1C1917',
        }}
      >
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={staggerContainer} style={{ order: 1 }}>
            <motion.h3 variants={fadeUp} style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#FF5376', marginBottom: '1rem', fontWeight: 800 }}>
              The Vision
            </motion.h3>
            <motion.h2 variants={fadeUp} style={{ fontSize: '2.25rem', fontWeight: '800', marginBottom: '1.75rem', lineHeight: 1.25, color: '#1C1917' }}>
              "We wanted to build something that felt less like complex spreadsheets, and more like playful pink architecture."
            </motion.h2>
            <motion.p variants={fadeUp} style={{ fontSize: '1.05rem', color: '#4A4A4A', fontWeight: 700 }}>
              — Phal Phanna, Founder & Lead Engineer
            </motion.p>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.6 }} style={{ order: 2 }}>
            <FounderPortrait />
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          position: 'relative',
          zIndex: 10,
          background: '#FFFFFF',
          color: '#1C1917',
          padding: '4rem 0 2rem',
          borderTop: '3.5px solid #1C1917',
          boxShadow: '0 -4px 0px #1C1917',
        }}
      >
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', marginBottom: '2.5rem' }}>
            <div style={{ flex: '1 1 300px' }}>
              <h3 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.75rem', color: '#1C1917' }}>
                WiT<span style={{ color: '#FF5376' }}>.</span>
              </h3>
              <p style={{ color: '#4A4A4A', lineHeight: 1.6, maxWidth: '350px', fontWeight: 600 }}>
                Playful & Powerful Pink Wedding Architecture. Plan, manage, and celebrate your perfect day.
              </p>
            </div>
            <div style={{ flex: '0 1 150px' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: '800', marginBottom: '0.85rem', color: '#1C1917' }}>Account</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                <Link to="/login" style={{ color: '#1C1917', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 700 }}>
                  Login
                </Link>
                <Link to="/register" style={{ color: '#FF5376', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 700 }}>
                  Register
                </Link>
              </div>
            </div>
          </div>
          <div style={{ borderTop: '2px solid #1C1917', paddingTop: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <p style={{ color: '#78716C', fontSize: '0.85rem', fontWeight: 700 }}>© 2026 WiT. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
