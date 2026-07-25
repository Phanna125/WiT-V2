import { motion } from 'framer-motion';
import { Clock, MapPin } from 'lucide-react';

export default function TimelineOverlay({ events }) {
  if (!events || events.length === 0) return null;

  return (
    <section style={{
      minHeight: '100vh',
      padding: '10vh var(--space-xl)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      position: 'relative',
      zIndex: 10,
    }}>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ 
          fontFamily: 'var(--font-display)', 
          fontSize: 'var(--overlay-font-size-title, 2.5rem)', 
          color: '#fff', 
          marginBottom: '4rem',
          textShadow: '0 2px 10px rgba(0,0,0,0.2)'
        }}
      >
        The Journey
      </motion.h2>

      <div style={{ position: 'relative', maxWidth: '600px', width: '100%', perspective: '1200px' }}>
        {events.map((event, i) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, rotateX: -90, y: -50 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, delay: 0.1, type: 'spring', bounce: 0.2 }}
            style={{
              position: 'relative',
              marginBottom: i === events.length - 1 ? 0 : '1rem',
              padding: 'var(--overlay-padding-timeline, 3rem)',
              background: 'rgba(20, 20, 20, 0.6)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              color: '#ffffff',
              borderRadius: i === 0 ? '8px 8px 0 0' : i === events.length - 1 ? '0 0 8px 8px' : '0',
              border: '1px solid rgba(255,255,255,0.05)',
              borderBottom: i === events.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1), 0 20px 40px rgba(0,0,0,0.5)',
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
              zIndex: events.length - i, // Ensure proper stacking for folds
            }}
          >
            {/* Fold Crease Shadow Effect */}
            <motion.div
              initial={{ opacity: 1 }}
              whileInView={{ opacity: 0 }}
              transition={{ duration: 1 }}
              style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, height: '100%',
                background: 'linear-gradient(to bottom, rgba(0,0,0,0.1), transparent)',
                pointerEvents: 'none'
              }}
            />
            {/* Removed generic "Fold 1" marker as per frontend design guidelines */}

            <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>
              {event.name}
            </h3>
            
            {event.description && (
              <p style={{ opacity: 0.8, marginBottom: '1rem', lineHeight: 1.6 }}>{event.description}</p>
            )}

            <div style={{ display: 'flex', gap: '1.5rem', opacity: 0.7, fontSize: '0.875rem' }}>
              {event.startTime && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Clock size={16} />
                  <span>
                    {new Date(event.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              )}
              {event.location && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MapPin size={16} />
                  <span>{event.location}</span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
