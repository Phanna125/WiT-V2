import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';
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
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'radial-gradient(circle at 80% 50%, rgba(129, 140, 248, 0.12) 0%, rgba(0, 0, 0, 0) 65%), #000000',
      padding: 'var(--space-lg)', position: 'relative', overflow: 'hidden',
    }}>
      {/* Decorative background circles */}
      <div style={{
        position: 'absolute', top: '10%', right: '10%',
        width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,179,193,0.03) 0%, transparent 70%)',
        filter: 'blur(40px)',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', left: '10%',
        width: '500px', height: '500px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(212,175,55,0.03) 0%, transparent 70%)',
        filter: 'blur(40px)',
        pointerEvents: 'none'
      }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{ width: '100%', maxWidth: '420px', position: 'relative', zIndex: 1 }}
      >
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}
          >
            {/* WiT Monogram replacing logo image */}
            <div style={{ 
              fontSize: '2.5rem', 
              fontWeight: '800', 
              color: '#ffffff', 
              fontFamily: 'var(--font-display)', 
              letterSpacing: '-0.04em'
            }}>
              WiT
            </div>
          </motion.div>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700,
            marginBottom: '0.5rem', color: '#ffffff'
          }}>
            Begin Your Journey
          </h1>
          <p style={{ color: '#a1a1aa', fontSize: '1rem', fontFamily: 'var(--font-body)' }}>
            Create your orchestration center
          </p>
        </div>

        <div style={{ 
          background: 'rgba(255, 255, 255, 0.03)', 
          backdropFilter: 'blur(24px)', 
          WebkitBackdropFilter: 'blur(24px)',
          border: '1px solid rgba(255, 255, 255, 0.1)', 
          borderRadius: '24px', 
          padding: '2.5rem',
          boxShadow: '0 30px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)'
        }}>
          <form onSubmit={handleSubmit}>
            {error && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{
                background: 'rgba(244, 67, 54, 0.1)', border: '1px solid rgba(244, 67, 54, 0.2)',
                borderRadius: '12px', padding: '1rem',
                marginBottom: '1.5rem', color: '#ffb3c1', fontSize: '0.875rem', textAlign: 'center'
              }}>
                {error}
              </motion.div>
            )}

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', color: '#a1a1aa', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }} htmlFor="reg-name">Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#71717a' }} />
                <input id="reg-name" type="text" placeholder="Your full name"
                  value={fullName} onChange={(e) => setFullName(e.target.value)} required 
                  style={{ 
                    width: '100%', padding: '1rem 1rem 1rem 44px', fontFamily: 'var(--font-body)',
                    fontSize: '1rem', color: '#ffffff', background: 'rgba(0, 0, 0, 0.3)',
                    border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '12px',
                    outline: 'none', transition: 'all 0.2s ease'
                  }}
                  onFocus={(e) => { e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)'; e.target.style.background = 'rgba(0, 0, 0, 0.5)'; }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)'; e.target.style.background = 'rgba(0, 0, 0, 0.3)'; }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', color: '#a1a1aa', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }} htmlFor="reg-email">Email</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#71717a' }} />
                <input id="reg-email" type="email" placeholder="you@example.com"
                  value={email} onChange={(e) => setEmail(e.target.value)} required 
                  style={{ 
                    width: '100%', padding: '1rem 1rem 1rem 44px', fontFamily: 'var(--font-body)',
                    fontSize: '1rem', color: '#ffffff', background: 'rgba(0, 0, 0, 0.3)',
                    border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '12px',
                    outline: 'none', transition: 'all 0.2s ease'
                  }}
                  onFocus={(e) => { e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)'; e.target.style.background = 'rgba(0, 0, 0, 0.5)'; }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)'; e.target.style.background = 'rgba(0, 0, 0, 0.3)'; }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', color: '#a1a1aa', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }} htmlFor="reg-password">Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#71717a' }} />
                <input id="reg-password" type="password" placeholder="At least 6 characters"
                  value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} 
                  style={{ 
                    width: '100%', padding: '1rem 1rem 1rem 44px', fontFamily: 'var(--font-body)',
                    fontSize: '1rem', color: '#ffffff', background: 'rgba(0, 0, 0, 0.3)',
                    border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '12px',
                    outline: 'none', transition: 'all 0.2s ease'
                  }}
                  onFocus={(e) => { e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)'; e.target.style.background = 'rgba(0, 0, 0, 0.5)'; }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)'; e.target.style.background = 'rgba(0, 0, 0, 0.3)'; }}
                />
              </div>
            </div>

            <button type="submit" disabled={loading}
              style={{ 
                width: '100%', background: '#ffffff', color: '#000000', padding: '1rem', 
                borderRadius: '12px', fontSize: '1rem', fontWeight: '600', border: 'none', 
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', 
                gap: '0.5rem', transition: 'all 0.2s ease', boxShadow: '0 4px 15px rgba(255,255,255,0.1)'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.02)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(255,255,255,0.2)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(255,255,255,0.1)'; }}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>
        </div>

        <p style={{ textAlign: 'center', marginTop: '2rem', color: '#a1a1aa', fontSize: '0.9375rem' }}>
          Already have an account? <Link to="/login" style={{ fontWeight: 600, color: '#ffffff', textDecoration: 'none' }}>Sign in</Link>
        </p>
        <p style={{ textAlign: 'center', marginTop: '1rem' }}>
          <Link to="/" style={{ color: '#71717a', textDecoration: 'none', fontSize: '0.85rem' }}>← Back to Home</Link>
        </p>
      </motion.div>
    </div>
  );
}
