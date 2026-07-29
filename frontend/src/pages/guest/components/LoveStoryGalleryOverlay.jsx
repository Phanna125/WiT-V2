import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, X, ChevronLeft, ChevronRight, Layers, Eye, Camera } from 'lucide-react';

export default function LoveStoryGalleryOverlay({ wedding, albums = [] }) {
  // Default albums if none provided
  const defaultAlbums = [
    {
      id: 1,
      title: 'Our First Adventure in Tokyo',
      coverUrl: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
      description: 'The spring trip where we knew we were meant to be together forever.',
      photos: [
        { id: 101, url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80', caption: 'Sunset walk at Cherry Blossom Park' },
        { id: 102, url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80', caption: 'Cozy coffee shop date in Shibuya' },
        { id: 103, url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80', caption: 'Lantern festival night' },
      ],
    },
    {
      id: 2,
      title: 'Beach Sunset Engagement Shoot',
      coverUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
      description: 'Golden hour pre-wedding photos by the ocean waves.',
      photos: [
        { id: 201, url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80', caption: 'Running along the tide' },
        { id: 202, url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80', caption: 'The proposal moment' },
      ],
    },
  ];

  const albumList = albums.length > 0 ? albums : defaultAlbums;
  const [selectedAlbumId, setSelectedAlbumId] = useState(albumList[0].id);
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);
  const [likes, setLikes] = useState({});

  const activeAlbum = albumList.find((a) => a.id === selectedAlbumId) || albumList[0];

  const handleLike = (photoId, e) => {
    e.stopPropagation();
    setLikes((prev) => ({ ...prev, [photoId]: (prev[photoId] || 0) + 1 }));
  };

  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '5rem 1.5rem',
        position: 'relative',
        zIndex: 10,
        fontFamily: "'Fredoka', 'Outfit', sans-serif",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{
          width: '100%',
          maxWidth: '860px',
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
          <Camera size={28} color="#1C1917" />
        </div>

        <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#1C1917', marginBottom: '0.25rem' }}>
          Pre-Wedding & Love Story Gallery
        </h2>
        <p style={{ color: '#78716C', fontWeight: 700, fontSize: '0.95rem', marginBottom: '2.5rem' }}>
          Explore our favorite adventure memories & pre-wedding photo shoots
        </p>

        {/* Album Selector Tabs */}
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '2.5rem' }}>
          {albumList.map((alb) => (
            <button
              key={alb.id}
              onClick={() => setSelectedAlbumId(alb.id)}
              style={{
                padding: '10px 20px',
                borderRadius: '14px',
                border: '2.5px solid #1C1917',
                background: selectedAlbumId === alb.id ? '#FF5376' : '#FFFDF9',
                color: selectedAlbumId === alb.id ? '#FFFFFF' : '#1C1917',
                boxShadow: selectedAlbumId === alb.id ? '4px 4px 0px #1C1917' : '2px 2px 0px #1C1917',
                fontWeight: 800,
                cursor: 'pointer',
                fontSize: '0.9rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Layers size={16} /> {alb.title}
            </button>
          ))}
        </div>

        {/* 3D Polaroid Photo Cards Stack */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem', justifyContent: 'center' }}>
          {activeAlbum.photos.map((photo, idx) => (
            <motion.div
              key={photo.id || idx}
              whileHover={{ scale: 1.04, rotate: (idx % 2 === 0 ? 2 : -2) }}
              onClick={() => setActivePhotoIndex(idx)}
              style={{
                background: '#FFFFFF',
                border: '3.5px solid #1C1917',
                borderRadius: '16px',
                padding: '12px 12px 18px 12px',
                boxShadow: '6px 6px 0px #1C1917',
                cursor: 'pointer',
                textAlign: 'left',
                position: 'relative',
              }}
            >
              <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '10px', border: '2px solid #1C1917' }}>
                <img
                  src={photo.url}
                  alt={photo.caption}
                  style={{ width: '100%', height: '220px', objectFit: 'cover', display: 'block' }}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '12px' }}>
                <p style={{ fontWeight: 800, fontSize: '0.9rem', color: '#1C1917', margin: 0, flex: 1, paddingRight: '8px' }}>
                  {photo.caption}
                </p>

                <button
                  onClick={(e) => handleLike(photo.id, e)}
                  style={{
                    background: '#FFE5EC',
                    border: '1.5px solid #1C1917',
                    borderRadius: '9999px',
                    padding: '4px 10px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    color: '#FF5376',
                    cursor: 'pointer',
                  }}
                >
                  <Heart size={14} fill="#FF5376" /> {likes[photo.id] || 0}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Lightbox Full-Screen Story Viewer Modal */}
      <AnimatePresence>
        {activePhotoIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhotoIndex(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 1000,
              backgroundColor: 'rgba(28, 25, 23, 0.85)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem',
            }}
          >
            <motion.div
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background: '#FFFFFF',
                border: '4px solid #1C1917',
                borderRadius: '24px',
                padding: '1.5rem',
                maxWidth: '650px',
                width: '100%',
                boxShadow: '8px 8px 0px #1C1917',
                position: 'relative',
                textAlign: 'center',
              }}
            >
              <button
                onClick={() => setActivePhotoIndex(null)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  background: '#FF5376',
                  color: '#FFFFFF',
                  border: '2px solid #1C1917',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  zIndex: 20,
                }}
              >
                <X size={20} />
              </button>

              <img
                src={activeAlbum.photos[activePhotoIndex].url}
                alt={activeAlbum.photos[activePhotoIndex].caption}
                style={{
                  width: '100%',
                  maxHeight: '65vh',
                  objectFit: 'contain',
                  borderRadius: '16px',
                  border: '3px solid #1C1917',
                }}
              />

              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1C1917', marginTop: '1rem', marginBottom: '0.25rem' }}>
                {activeAlbum.photos[activePhotoIndex].caption}
              </h3>
              <p style={{ color: '#78716C', fontWeight: 700, fontSize: '0.9rem' }}>
                Album: {activeAlbum.title}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
