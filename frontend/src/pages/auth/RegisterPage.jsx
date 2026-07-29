import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Sparkles } from 'lucide-react';
import { useAuthStore } from '../../store/useStore';

export default function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const register = useAuthStore((s) => s.register);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(email, password, fullName);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FAF7F2',
        backgroundImage: 'radial-gradient(rgba(255, 83, 118, 0.15) 15%, transparent 16%), radial-gradient(rgba(78, 205, 196, 0.15) 15%, transparent 16%)',
        backgroundSize: '48px 48px',
        backgroundPosition: '0 0, 24px 24px',
        padding: 'var(--space-lg)',
        position: 'relative',
        fontFamily: "'Fredoka', 'Outfit', sans-serif",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ width: '100%', maxWidth: '420px', position: 'relative', zIndex: 1 }}
      >
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}
          >
            <img
              src="/logo.png"
              alt="WiT Cartoon Logo"
              style={{
                height: '64px',
                width: 'auto',
                objectFit: 'contain',
                borderRadius: '16px',
                border: '3px solid #1C1917',
                boxShadow: '4px 4px 0px #1C1917',
                background: '#FFFFFF',
                padding: '4px 10px',
              }}
            />
          </motion.div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.25rem', color: '#1C1917' }}>
            Begin Your Journey
          </h1>
          <p style={{ color: '#78716C', fontSize: '0.95rem', fontWeight: 600 }}>
            Create your wedding plan account
          </p>
        </div>

        <div
          style={{
            background: '#FFFFFF',
            border: '3.5px solid #1C1917',
            borderRadius: '24px',
            padding: '2.25rem',
            boxShadow: '6px 6px 0px #1C1917, 0 15px 35px rgba(0,0,0,0.05)',
          }}
        >
          <form onSubmit={handleSubmit}>
            {error && (
              <div
                style={{
                  background: '#FFE5EC',
                  border: '2.5px solid #1C1917',
                  boxShadow: '3px 3px 0px #1C1917',
                  borderRadius: '12px',
                  padding: '0.85rem',
                  marginBottom: '1.25rem',
                  color: '#FF4757',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  textAlign: 'center',
                }}
              >
                {error}
              </div>
            )}

            <div style={{ marginBottom: '1.25rem' }}>
              <label
                style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#1C1917', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}
                htmlFor="reg-name"
              >
                Full Name
              </label>
              <div style={{ position: 'relative' }}>
                <User
                  size={18}
                  style={{
                    position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)',
                    color: '#1C1917',
                  }}
                />
                <input
                  id="reg-name"
                  type="text"
                  placeholder="Your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '0.85rem 0.85rem 0.85rem 44px',
                    fontFamily: "'Fredoka', sans-serif",
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    color: '#1C1917',
                    background: '#FFFFFF',
                    border: '3px solid #1C1917',
                    borderRadius: '14px',
                    boxShadow: '3px 3px 0px #1C1917',
                    outline: 'none',
                  }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label
                style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#1C1917', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}
                htmlFor="reg-email"
              >
                Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <Mail
                  size={18}
                  style={{
                    position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)',
                    color: '#1C1917',
                  }}
                />
                <input
                  id="reg-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '0.85rem 0.85rem 0.85rem 44px',
                    fontFamily: "'Fredoka', sans-serif",
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    color: '#1C1917',
                    background: '#FFFFFF',
                    border: '3px solid #1C1917',
                    borderRadius: '14px',
                    boxShadow: '3px 3px 0px #1C1917',
                    outline: 'none',
                  }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '1.75rem' }}>
              <label
                style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#1C1917', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}
                htmlFor="reg-password"
              >
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <Lock
                  size={18}
                  style={{
                    position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)',
                    color: '#1C1917',
                  }}
                />
                <input
                  id="reg-password"
                  type="password"
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  style={{
                    width: '100%',
                    padding: '0.85rem 0.85rem 0.85rem 44px',
                    fontFamily: "'Fredoka', sans-serif",
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    color: '#1C1917',
                    background: '#FFFFFF',
                    border: '3px solid #1C1917',
                    borderRadius: '14px',
                    boxShadow: '3px 3px 0px #1C1917',
                    outline: 'none',
                  }}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
              style={{
                width: '100%',
                padding: '0.9rem',
                fontSize: '1rem',
                justifyContent: 'center',
              }}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>
        </div>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#78716C', fontSize: '0.9rem', fontWeight: 600 }}>
          Already have an account?{' '}
          <Link to="/login" style={{ fontWeight: 700, color: '#FF5376', textDecoration: 'underline' }}>
            Sign in
          </Link>
        </p>
        <p style={{ textAlign: 'center', marginTop: '0.75rem' }}>
          <Link to="/" style={{ color: '#1C1917', textDecoration: 'none', fontSize: '0.85rem', fontWeight: 700 }}>
            ← Back to Home
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
