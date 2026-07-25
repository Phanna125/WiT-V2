import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';

export default function VenueReveal({ events }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  
  const mainEvent = events?.find(e => e.latitude && e.longitude) || events?.[0];
  if (!mainEvent) return null;

  const openInMaps = () => {
    window.open(`https://www.google.com/maps/search/?api=1&query=${mainEvent.latitude},${mainEvent.longitude}`, '_blank');
  };

  return (
    <section 
      ref={containerRef}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        zIndex: 10
      }}
    >
      {/* Cinematic Parallax Background */}
      <motion.div 
        style={{
          position: 'absolute',
          inset: '-20%', // Make it larger for parallax
          y,
          background: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070") center/cover',
          zIndex: -1,
          filter: 'blur(2px)'
        }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotateX: 10 }}
        whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
        transition={{ duration: 1, type: "spring" }}
        viewport={{ once: true }}
        style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          padding: 'var(--overlay-padding-timeline, 4rem 3rem)',
          borderRadius: '24px',
          border: '1px solid rgba(255,255,255,0.2)',
          boxShadow: '0 30px 60px rgba(0,0,0,0.4)',
          textAlign: 'center',
          color: '#fff',
          maxWidth: '500px',
          width: '90%'
        }}
      >
        <MapPin size={48} color="#d4af37" style={{ margin: '0 auto 1.5rem' }} />
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--overlay-font-size-title, 2.5rem)', marginBottom: '0.5rem', letterSpacing: '2px' }}>
          {mainEvent.name}
        </h2>
        <p style={{ fontSize: '1.125rem', opacity: 0.8, marginBottom: '2rem', lineHeight: 1.6 }}>
          {mainEvent.address}
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button 
            onClick={openInMaps}
            style={{
              padding: '12px 24px',
              borderRadius: '30px',
              border: 'none',
              background: '#fff',
              color: '#000',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              transition: 'transform 0.2s',
            }}
            onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            <Navigation size={18} /> Get Directions
          </button>
        </div>
      </motion.div>
    </section>
  );
}
