import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, Navigation } from 'lucide-react';

export default function VenueReveal({ events }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const mainEvent = events?.find((e) => e.latitude && e.longitude) || events?.[0];
  if (!mainEvent) return null;

  const openInMaps = () => {
    window.open(`https://www.google.com/maps/search/?api=1&query=${mainEvent.latitude || 11.5564},${mainEvent.longitude || 104.9282}`, '_blank');
  };

  return (
    <section
      ref={containerRef}
      style={{
        position: 'relative',
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 2rem',
        zIndex: 10,
        fontFamily: "'Fredoka', 'Outfit', sans-serif",
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        style={{
          background: '#FFFFFF',
          border: '3.5px solid #1C1917',
          borderRadius: '24px',
          padding: '3rem 2.5rem',
          boxShadow: '6px 6px 0px #1C1917, 0 15px 35px rgba(0,0,0,0.06)',
          textAlign: 'center',
          color: '#1C1917',
          maxWidth: '520px',
          width: '100%',
        }}
      >
        <div
          style={{
            width: '56px',
            height: '56px',
            background: '#FFD166',
            border: '3px solid #1C1917',
            boxShadow: '4px 4px 0px #1C1917',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem',
          }}
        >
          <MapPin size={28} color="#1C1917" />
        </div>

        <h2 style={{ fontSize: '2.25rem', fontWeight: 800, marginBottom: '0.5rem', color: '#1C1917' }}>
          {mainEvent.name}
        </h2>
        <p style={{ fontSize: '1rem', fontWeight: 600, color: '#4A4A4A', marginBottom: '2rem', lineHeight: 1.5 }}>
          {mainEvent.address || mainEvent.location || 'Wedding Venue Location'}
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button onClick={openInMaps} className="btn btn-primary" style={{ padding: '0.85rem 1.75rem', fontSize: '0.95rem' }}>
            <Navigation size={18} /> Open Location Directions
          </button>
        </div>
      </motion.div>
    </section>
  );
}
