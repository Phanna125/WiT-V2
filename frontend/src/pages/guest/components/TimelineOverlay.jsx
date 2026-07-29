import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, Sparkles, Radio } from 'lucide-react';

export default function TimelineOverlay({ events }) {
  const [activeFilter, setActiveFilter] = useState('ALL');

  if (!events || events.length === 0) return null;

  const now = new Date();

  const getEventStatus = (event) => {
    if (!event.startTime) return null;
    const start = new Date(event.startTime);
    const end = event.endTime ? new Date(event.endTime) : new Date(start.getTime() + 2 * 60 * 60 * 1000);

    if (now >= start && now <= end) {
      return { label: 'HAPPENING NOW', color: '#06D6A0' };
    } else if (start > now && start.getTime() - now.getTime() < 3 * 60 * 60 * 1000) {
      return { label: 'UP NEXT', color: '#FFD166' };
    }
    return null;
  };

  return (
    <section
      style={{
        minHeight: '100vh',
        padding: '8vh var(--space-xl)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
        zIndex: 10,
        fontFamily: "'Fredoka', 'Outfit', sans-serif",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: '#FFD166',
          border: '3px solid #1C1917',
          boxShadow: '4px 4px 0px #1C1917',
          borderRadius: '16px',
          padding: '8px 20px',
          marginBottom: '2rem',
        }}
      >
        <Sparkles size={20} color="#1C1917" />
        <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#1C1917', margin: 0 }}>
          Event Schedule
        </h2>
      </motion.div>

      <div style={{ position: 'relative', maxWidth: '580px', width: '100%', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {events.map((event, i) => {
          const status = getEventStatus(event);

          return (
            <motion.div
              key={event.id || i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              style={{
                background: '#FFFFFF',
                border: '3.5px solid #1C1917',
                borderRadius: '20px',
                padding: '1.75rem',
                boxShadow: '5px 5px 0px #1C1917',
                color: '#1C1917',
                position: 'relative',
              }}
            >
              {status && (
                <div
                  style={{
                    position: 'absolute',
                    top: '-12px',
                    right: '20px',
                    background: status.color,
                    color: status.color === '#FFD166' ? '#1C1917' : '#FFFFFF',
                    border: '2px solid #1C1917',
                    boxShadow: '2px 2px 0px #1C1917',
                    borderRadius: '9999px',
                    padding: '2px 10px',
                    fontSize: '0.65rem',
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <Radio size={12} /> {status.label}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px', marginBottom: '0.75rem' }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1C1917' }}>
                  {event.name}
                </h3>
                {event.startTime && (
                  <div
                    style={{
                      background: '#FFE5EC',
                      border: '2px solid #1C1917',
                      boxShadow: '2px 2px 0px #1C1917',
                      borderRadius: '10px',
                      padding: '4px 10px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      color: '#FF5376',
                    }}
                  >
                    <Clock size={14} />
                    <span>
                      {new Date(event.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                )}
              </div>

              {event.description && (
                <p style={{ color: '#4A4A4A', fontSize: '0.95rem', fontWeight: 600, marginBottom: '1rem', lineHeight: 1.5 }}>
                  {event.description}
                </p>
              )}

              {event.location && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#1C1917', fontSize: '0.85rem', fontWeight: 700 }}>
                  <MapPin size={16} color="#FF6584" />
                  <span>{event.location}</span>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
