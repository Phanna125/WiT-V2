import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/useStore';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const navigate = useNavigate();

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 30);

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        // Scrolling DOWN -> Hide navbar
        setVisible(false);
        setMobileOpen(false);
      } else {
        // Scrolling UP -> Reveal navbar
        setVisible(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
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
    padding: scrolled ? '0.6rem 0' : '1rem 0',
    background: '#FFFDF9',
    borderBottom: '3.5px solid #1C1917',
    boxShadow: '0 4px 0px #1C1917',
    transform: visible ? 'translateY(0)' : 'translateY(-120%)',
    transition: 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), padding 0.2s ease, background 0.2s ease',
  };

  const linkStyle = {
    color: '#1C1917',
    textDecoration: 'none',
    fontSize: '0.95rem',
    fontWeight: '700',
    fontFamily: "'Fredoka', sans-serif",
    cursor: 'pointer',
    padding: '6px 14px',
    borderRadius: '10px',
    border: '2px solid transparent',
    transition: 'all 0.15s cubic-bezier(0.34, 1.56, 0.64, 1)',
  };

  return (
    <nav style={navStyle}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* 2D Cartoon Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <img
            src="/logo.png"
            alt="WiT Cartoon Logo"
            style={{
              height: '46px',
              width: 'auto',
              objectFit: 'contain',
              borderRadius: '12px',
              border: '2.5px solid #1C1917',
              boxShadow: '3px 3px 0px #1C1917',
              background: '#FFFFFF',
              padding: '2px 6px',
            }}
          />
        </Link>

        {/* Desktop Nav Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }} className="desktop-nav">
          <span
            onClick={() => scrollTo('features-section')}
            style={linkStyle}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#FFEBF0';
              e.currentTarget.style.border = '2px solid #1C1917';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.border = '2px solid transparent';
            }}
          >
            Features
          </span>
          <span
            onClick={() => scrollTo('solution-section')}
            style={linkStyle}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#FFEBF0';
              e.currentTarget.style.border = '2px solid #1C1917';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.border = '2px solid transparent';
            }}
          >
            Solution
          </span>
          <span
            onClick={() => scrollTo('how-it-works')}
            style={linkStyle}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#FFEBF0';
              e.currentTarget.style.border = '2px solid #1C1917';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.border = '2px solid transparent';
            }}
          >
            How it Works
          </span>
        </div>

        {/* Auth Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }} className="desktop-nav">
          {isAuthenticated ? (
            <button
              className="btn btn-secondary"
              onClick={() => navigate('/dashboard')}
              style={{
                fontSize: '0.9rem',
                padding: '0.5rem 1.25rem',
              }}
            >
              Dashboard
            </button>
          ) : (
            <>
              <Link
                to="/login"
                style={{
                  ...linkStyle,
                  fontWeight: '700',
                }}
              >
                Login
              </Link>
              <button
                className="btn btn-primary"
                onClick={() => navigate('/register')}
                style={{
                  fontSize: '0.9rem',
                  padding: '0.5rem 1.25rem',
                }}
              >
                Get Started
              </button>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="mobile-nav-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', color: '#1C1917' }}
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: '#FFFDF9',
            borderBottom: '3.5px solid #1C1917',
            padding: '1.5rem',
            boxShadow: '0 8px 0px #1C1917',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          <span onClick={() => scrollTo('features-section')} style={linkStyle}>Features</span>
          <span onClick={() => scrollTo('solution-section')} style={linkStyle}>Solution</span>
          <span onClick={() => scrollTo('how-it-works')} style={linkStyle}>How it Works</span>
          <hr style={{ border: 'none', borderTop: '2px solid #1C1917' }} />
          {isAuthenticated ? (
            <Link to="/dashboard" style={{ ...linkStyle, color: '#FF5376' }}>Dashboard</Link>
          ) : (
            <>
              <Link to="/login" style={linkStyle}>Login</Link>
              <Link to="/register" style={{ ...linkStyle, color: '#FF5376', fontWeight: '700' }}>Get Started →</Link>
            </>
          )}
        </motion.div>
      )}
    </nav>
  );
}
