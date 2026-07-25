import { motion } from 'framer-motion';

export default function OpeningIntro({ guest, onStart }) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        background: '#0a0a0a',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        padding: '2rem',
        textAlign: 'center'
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <div style={{
          width: '60px', height: '60px',
          border: '1px solid rgba(212, 175, 55, 0.5)',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 2rem',
          fontFamily: 'var(--font-script)', fontSize: '1.5rem', color: '#d4af37'
        }}>
          W
        </div>
        
        <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.875rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1.5rem', opacity: 0.6 }}>
          A Digital Wedding Journey
        </p>

        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '3rem', color: '#fff' }}>
          Welcome, {guest?.fullName || 'Guest'}
        </h1>
      </motion.div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        onClick={onStart}
        style={{
          background: 'transparent',
          border: '1px solid #d4af37',
          color: '#d4af37',
          padding: '12px 32px',
          borderRadius: '30px',
          fontSize: '0.875rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          outline: 'none'
        }}
        onMouseOver={e => {
          e.currentTarget.style.background = '#d4af37';
          e.currentTarget.style.color = '#000';
        }}
        onMouseOut={e => {
          e.currentTarget.style.background = 'transparent';
          e.currentTarget.style.color = '#d4af37';
        }}
      >
        Open Invitation
      </motion.button>
    </motion.div>
  );
}
