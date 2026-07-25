import { motion, useScroll, useTransform } from 'framer-motion';

export default function HeroOverlay({ wedding, guest }) {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  return (
    <motion.section 
      style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        pointerEvents: 'none',
        padding: '2rem',
        color: '#ffffff',
        opacity
      }}
    >
      <motion.div 
        initial={{ opacity: 0, y: 30 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 1.5, delay: 0.5 }}
      >
        <p style={{ 
          fontFamily: 'var(--font-display)', 
          fontSize: '0.875rem', 
          letterSpacing: '0.2em', 
          textTransform: 'uppercase',
          marginBottom: '2rem',
          opacity: 0.8
        }}>
          A Personal Invitation Awaits
        </p>

        <p style={{ fontFamily: 'var(--font-script)', fontSize: '1.5rem', color: '#d4af37' }}>
          For {guest?.fullName || 'Our Honored Guest'}
        </p>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        style={{ position: 'absolute', bottom: '3rem', color: '#d4af37', opacity: 0.8 }}
      >
        <p style={{ fontSize: '0.75rem', marginBottom: '1rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Scroll to Unbox</p>
        <div style={{ width: '1px', height: '30px', background: 'linear-gradient(to bottom, #d4af37, transparent)', margin: '0 auto' }} />
      </motion.div>
    </motion.section>
  );
}
