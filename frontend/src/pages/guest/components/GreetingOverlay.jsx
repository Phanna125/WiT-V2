import { motion } from 'framer-motion';
import { Heart, Sparkles, Crown } from 'lucide-react';
import WeddingCountdown from '../../../components/WeddingCountdown';

export default function GreetingOverlay({ wedding, guest }) {
  const fadeInUp = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const staggerParent = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 2rem',
        position: 'relative',
        zIndex: 10,
        fontFamily: "'Fredoka', 'Outfit', sans-serif",
      }}
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-10%' }}
        variants={staggerParent}
        style={{
          background: '#FFFFFF',
          border: '3.5px solid #1C1917',
          borderRadius: '24px',
          padding: '3.5rem 2.5rem',
          maxWidth: '580px',
          width: '100%',
          textAlign: 'center',
          boxShadow: '6px 6px 0px #1C1917, 0 15px 35px rgba(0,0,0,0.06)',
          color: '#1C1917',
          position: 'relative',
        }}
      >
        <motion.div
          variants={fadeInUp}
          style={{
            width: '56px',
            height: '56px',
            background: '#FFE5EC',
            border: '3px solid #1C1917',
            boxShadow: '4px 4px 0px #1C1917',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem',
          }}
        >
          <Heart size={26} color="#FF6584" fill="#FF6584" />
        </motion.div>

        <motion.p variants={fadeInUp} style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.75rem', color: '#1C1917' }}>
          Dear {guest?.fullName || 'Honored Guest'},
        </motion.p>

        <motion.p variants={fadeInUp} style={{ fontSize: '1.15rem', fontWeight: 600, color: '#4A4A4A', lineHeight: 1.5, marginBottom: '2rem' }}>
          We would be overjoyed and honored to celebrate our wedding day together with you.
        </motion.p>

        {/* Special 3D Enamel Ribbon Card for Couple Name */}
        <motion.div
          variants={fadeInUp}
          style={{
            background: 'linear-gradient(135deg, #FFEBF0 0%, #FFF0F5 100%)',
            border: '3px solid #1C1917',
            boxShadow: '4px 4px 0px #1C1917',
            borderRadius: '20px',
            padding: '1.5rem 1rem',
            margin: '1.5rem 0',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '-16px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: '#FFD166',
              border: '2px solid #1C1917',
              boxShadow: '2px 2px 0px #1C1917',
              borderRadius: '9999px',
              padding: '2px 14px',
              fontSize: '0.75rem',
              fontWeight: 800,
              color: '#1C1917',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              textTransform: 'uppercase',
            }}
          >
            <Crown size={12} /> The Happy Couple
          </div>

          <h2
            style={{
              fontSize: '2.1rem',
              fontWeight: 800,
              color: '#FF5376',
              letterSpacing: '-0.01em',
              margin: '0.25rem 0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            <Sparkles size={20} color="#FFD166" />
            {wedding?.groomName} & {wedding?.brideName}
            <Sparkles size={20} color="#FFD166" />
          </h2>
        </motion.div>

        {/* Live Real-Time Animated Countdown */}
        <motion.div variants={fadeInUp}>
          <WeddingCountdown targetDate={wedding?.weddingDate || '2026-10-26T16:00:00'} />
        </motion.div>
      </motion.div>
    </section>
  );
}
