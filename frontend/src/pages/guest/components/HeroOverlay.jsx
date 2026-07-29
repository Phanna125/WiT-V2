import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, ArrowDown } from 'lucide-react';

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
        color: '#1C1917',
        opacity,
        fontFamily: "'Fredoka', 'Outfit', sans-serif",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: '#FFD166',
            border: '2.5px solid #1C1917',
            boxShadow: '3px 3px 0px #1C1917',
            borderRadius: '9999px',
            padding: '6px 18px',
            marginBottom: '1.5rem',
            fontSize: '0.85rem',
            fontWeight: 700,
            color: '#1C1917',
          }}
        >
          <Sparkles size={16} /> A Personal Invitation Awaits
        </div>

        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#1C1917' }}>
          For {guest?.fullName || 'Our Honored Guest'}
        </h2>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          bottom: '3rem',
          color: '#1C1917',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Scroll to Unbox
        </span>
        <div
          style={{
            width: '32px',
            height: '32px',
            background: '#FF6584',
            border: '2px solid #1C1917',
            borderRadius: '50%',
            boxShadow: '2px 2px 0px #1C1917',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
          }}
        >
          <ArrowDown size={16} />
        </div>
      </motion.div>
    </motion.section>
  );
}
