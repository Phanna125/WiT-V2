import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/useStore';
import { Heart, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    padding: scrolled ? '0.75rem 0' : '1.25rem 0',
    background: scrolled ? 'var(--bg-glass)' : 'transparent',
    backdropFilter: scrolled ? 'blur(12px) saturate(180%)' : 'none',
    borderBottom: scrolled ? '1px solid var(--border-color)' : 'none',
    transition: 'all 0.3s ease',
  };

  const linkStyle = {
    color: 'var(--text-primary)',
    textDecoration: 'none',
    fontSize: '0.95rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'color 0.2s',
  };

  return (
    <nav style={navStyle}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <img src="/logo.png" alt="WiT Logo" style={{ height: '36px', width: 'auto', objectFit: 'contain' }} />
          <span style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-0.03em' }}>
            WiT<span style={{ color: 'var(--text-secondary)' }}>.</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="desktop-nav">
          <span onClick={() => scrollTo('features-section')} style={linkStyle}>Features</span>
          <span onClick={() => scrollTo('solution-section')} style={linkStyle}>Solution</span>
          <span onClick={() => scrollTo('how-it-works')} style={linkStyle}>How it Works</span>
        </div>

        {/* Auth Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }} className="desktop-nav">
          {isAuthenticated ? (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/dashboard')}
              style={{
                background: 'var(--text-primary)',
                color: 'var(--bg-primary)',
                border: 'none',
                padding: '0.6rem 1.5rem',
                borderRadius: '50px',
                fontWeight: '500',
                fontSize: '0.9rem',
                cursor: 'pointer',
              }}
            >
              Dashboard
            </motion.button>
          ) : (
            <>
              <Link to="/login" style={{ ...linkStyle, color: 'var(--text-primary)', fontWeight: '600' }}>Login</Link>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/register')}
                style={{
                  background: 'var(--text-primary)',
                  color: 'var(--bg-primary)',
                  border: 'none',
                  padding: '0.6rem 1.5rem',
                  borderRadius: '50px',
                  fontWeight: '500',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                Get Started
              </motion.button>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="mobile-nav-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-primary)' }}
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: 'var(--bg-secondary)',
            padding: '1.5rem',
            boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          <span onClick={() => scrollTo('features-section')} style={linkStyle}>Features</span>
          <span onClick={() => scrollTo('solution-section')} style={linkStyle}>Solution</span>
          <span onClick={() => scrollTo('how-it-works')} style={linkStyle}>How it Works</span>
          <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)' }} />
          {isAuthenticated ? (
            <Link to="/dashboard" style={{ ...linkStyle, color: 'var(--color-brand-pink)' }}>Dashboard</Link>
          ) : (
            <>
              <Link to="/login" style={linkStyle}>Login</Link>
              <Link to="/register" style={{ ...linkStyle, color: 'var(--color-brand-pink)', fontWeight: '700' }}>Get Started →</Link>
            </>
          )}
        </motion.div>
      )}
    </nav>
  );
}
