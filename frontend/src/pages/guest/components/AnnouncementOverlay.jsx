import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Megaphone, Pin, Heart, Sparkles, MessageCircle, PartyPopper } from 'lucide-react';

export default function AnnouncementOverlay({ wedding, announcements = [] }) {
  const [cheerCount, setCheerCount] = useState(128);
  const [floatingHearts, setFloatingHearts] = useState([]);

  // Default announcements if couple hasn't added custom ones yet
  const defaultAnnouncements = [
    {
      id: 1,
      title: 'Shuttle Bus Transportation',
      content: 'Shuttle buses will depart from the Grand Hotel Lobby directly to Meadowbrook Gardens at 3:15 PM.',
      tag: 'PINNED NOTICE',
      color: '#FF5376',
    },
    {
      id: 2,
      title: 'Dress Code & Theme',
      content: 'Elegant Cocktail & Pastel Warm Tones. Comfortable footwear recommended for garden photo sessions!',
      tag: 'FUN TIP',
      color: '#FFD166',
    },
    {
      id: 3,
      title: 'After-Party Celebration',
      content: 'Join us at the Rooftop Lounge starting midnight for music, cocktails, and late-night snacks!',
      tag: 'PARTY ANNOUNCEMENT',
      color: '#4ECDC4',
    },
  ];

  const displayList = announcements.length > 0 ? announcements : defaultAnnouncements;

  const handleSendCheer = (e) => {
    setCheerCount((prev) => prev + 1);
    const id = Date.now();
    const xOffset = (Math.random() - 0.5) * 120;
    setFloatingHearts((prev) => [...prev, { id, x: xOffset }]);
    setTimeout(() => {
      setFloatingHearts((prev) => prev.filter((h) => h.id !== id));
    }, 1500);
  };

  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 1.5rem',
        position: 'relative',
        zIndex: 10,
        fontFamily: "'Fredoka', 'Outfit', sans-serif",
      }}
    >
      {/* Floating Hearts Animation Container */}
      <div style={{ position: 'absolute', bottom: '100px', pointerEvents: 'none', zIndex: 30 }}>
        <AnimatePresence>
          {floatingHearts.map((heart) => (
            <motion.div
              key={heart.id}
              initial={{ opacity: 1, y: 0, scale: 0.8, x: heart.x }}
              animate={{ opacity: 0, y: -180, scale: 1.5 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
              style={{ position: 'absolute' }}
            >
              <Heart size={36} color="#FF5376" fill="#FF5376" />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{
          width: '100%',
          maxWidth: '680px',
          background: '#FFFFFF',
          border: '3.5px solid #1C1917',
          borderRadius: '24px',
          padding: '3rem 2rem',
          boxShadow: '6px 6px 0px #1C1917, 0 15px 35px rgba(0,0,0,0.06)',
          textAlign: 'center',
          color: '#1C1917',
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
            margin: '0 auto 1.25rem',
          }}
        >
          <Megaphone size={28} color="#1C1917" />
        </div>

        <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#1C1917', marginBottom: '0.4rem' }}>
          Couple Announcements & Updates
        </h2>
        <p style={{ color: '#78716C', fontWeight: 700, fontSize: '0.95rem', marginBottom: '2.5rem' }}>
          Important notes & fun details for our guests
        </p>

        {/* Announcement Cards Stack */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', textAlign: 'left', marginBottom: '2.5rem' }}>
          {displayList.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -3 }}
              style={{
                background: '#FFFDF9',
                border: '2.5px solid #1C1917',
                boxShadow: '3px 3px 0px #1C1917',
                borderRadius: '18px',
                padding: '1.25rem 1.5rem',
                position: 'relative',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span
                  style={{
                    background: item.color || '#FF5376',
                    color: item.color === '#FFD166' ? '#1C1917' : '#FFFFFF',
                    border: '1.5px solid #1C1917',
                    borderRadius: '9999px',
                    padding: '2px 10px',
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <Pin size={10} /> {item.tag || 'ANNOUNCEMENT'}
                </span>
              </div>
              <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#1C1917', marginBottom: '0.35rem' }}>
                {item.title}
              </h4>
              <p style={{ color: '#4A4A4A', fontSize: '0.95rem', lineHeight: 1.5, fontWeight: 600 }}>
                {item.content}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Interactive Guest Love Cheer Section */}
        <div
          style={{
            background: 'linear-gradient(135deg, #FFEBF0 0%, #FFF0F5 100%)',
            border: '2.5px solid #1C1917',
            boxShadow: '3px 3px 0px #1C1917',
            borderRadius: '20px',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#1C1917', fontWeight: 800 }}>
            <PartyPopper size={20} color="#FF5376" />
            <span>Send Love & Cheers to the Couple!</span>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSendCheer}
            className="btn btn-primary"
            style={{
              padding: '10px 24px',
              fontSize: '1rem',
              gap: '8px',
              background: 'linear-gradient(135deg, #FF6584 0%, #FF4757 100%)',
            }}
          >
            <Heart size={20} fill="#FFFFFF" /> Send Love Cheer ({cheerCount})
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
