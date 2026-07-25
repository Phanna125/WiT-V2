import { motion } from 'framer-motion';

export default function GreetingOverlay({ wedding, guest }) {
  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '4rem 2rem',
      position: 'relative',
      zIndex: 10,
    }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-20%" }}
        transition={{ duration: 1 }}
        style={{
          background: 'rgba(20, 20, 20, 0.6)', // Sleek dark glass
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderRadius: '4px',
          padding: 'var(--overlay-padding, 6rem 4rem)',
          maxWidth: '600px',
          width: '100%',
          textAlign: 'center',
          border: '1px solid rgba(255,255,255,0.05)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1), 0 30px 60px rgba(0,0,0,0.5)',
          color: '#ffffff',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Subtle gold foil border effect */}
        <div style={{
          position: 'absolute',
          inset: '12px',
          border: '1px solid #d4af37',
          opacity: 0.5,
          pointerEvents: 'none'
        }} />

        <p style={{ fontFamily: 'var(--font-script)', fontSize: 'var(--overlay-font-size-title, 2.5rem)', marginBottom: '2rem', color: '#d4af37' }}>
          Dear {guest?.fullName || 'Guest'},
        </p>
        
        {/* Handwritten Feel Animation */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-20%" }}
          variants={{
            visible: { transition: { staggerChildren: 0.05 } },
            hidden: {}
          }}
          style={{ fontFamily: 'var(--font-script)', fontSize: 'var(--overlay-font-size-title, 2.5rem)', lineHeight: 1.4, marginBottom: '2rem' }}
        >
          {Array.from("We would be honoured").map((char, i) => (
            <motion.span
              key={`line1-${i}`}
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0 }
              }}
            >
              {char}
            </motion.span>
          ))}
          <br />
          {Array.from("to celebrate this day with you.").map((char, i) => (
            <motion.span
              key={`line2-${i}`}
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0 }
              }}
            >
              {char}
            </motion.span>
          ))}
        </motion.div>

        <div style={{ margin: '3rem auto', width: '40px', height: '1px', background: '#d4af37' }} />

        <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          {wedding?.groomName} & {wedding?.brideName}
        </p>

        {wedding?.weddingDate && (
          <p style={{ marginTop: '1rem', opacity: 0.6, fontSize: '0.875rem', letterSpacing: '0.05em' }}>
            {new Date(wedding.weddingDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        )}
      </motion.div>
    </section>
  );
}
