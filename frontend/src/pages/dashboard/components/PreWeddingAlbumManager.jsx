import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon, Plus, Trash2, Heart, Sparkles, FolderPlus, Eye, Layers } from 'lucide-react';

export default function PreWeddingAlbumManager() {
  const [albums, setAlbums] = useState([
    {
      id: 1,
      title: 'Our First Adventure in Tokyo',
      date: 'Spring 2024',
      coverUrl: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
      description: 'The trip where we knew we were meant to be together forever.',
      photos: [
        { id: 101, url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80', caption: 'Sunset walk at Cherry Blossom Park' },
        { id: 102, url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80', caption: 'Cozy coffee shop date in Shibuya' },
        { id: 103, url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80', caption: 'Lantern festival night' },
      ],
    },
    {
      id: 2,
      title: 'Beach Sunset Engagement Shoot',
      date: 'Summer 2025',
      coverUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
      description: 'Golden hour pre-wedding photos by the ocean waves.',
      photos: [
        { id: 201, url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80', caption: 'Running along the tide' },
        { id: 202, url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80', caption: 'The proposal moment' },
      ],
    },
  ]);

  const [activeAlbumId, setActiveAlbumId] = useState(1);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCoverUrl, setNewCoverUrl] = useState('');
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [newPhotoCaption, setNewPhotoCaption] = useState('');

  const activeAlbum = albums.find((a) => a.id === activeAlbumId) || albums[0];

  const handleCreateAlbum = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const album = {
      id: Date.now(),
      title: newTitle,
      description: newDesc || 'Special memory album',
      coverUrl: newCoverUrl || 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
      photos: [],
    };
    setAlbums([...albums, album]);
    setActiveAlbumId(album.id);
    setNewTitle('');
    setNewDesc('');
    setNewCoverUrl('');
  };

  const handleAddPhoto = (e) => {
    e.preventDefault();
    if (!newPhotoUrl.trim() || !activeAlbum) return;
    const newPhoto = {
      id: Date.now(),
      url: newPhotoUrl,
      caption: newPhotoCaption || 'Special Moment',
    };
    setAlbums(
      albums.map((alb) =>
        alb.id === activeAlbum.id ? { ...alb, photos: [...alb.photos, newPhoto] } : alb
      )
    );
    setNewPhotoUrl('');
    setNewPhotoCaption('');
  };

  const handleDeletePhoto = (photoId) => {
    setAlbums(
      albums.map((alb) =>
        alb.id === activeAlbum.id
          ? { ...alb, photos: alb.photos.filter((p) => p.id !== photoId) }
          : alb
      )
    );
  };

  const handleDeleteAlbum = (albumId) => {
    if (albums.length <= 1) return;
    const filtered = albums.filter((a) => a.id !== albumId);
    setAlbums(filtered);
    setActiveAlbumId(filtered[0].id);
  };

  return (
    <div style={{ fontFamily: "'Fredoka', 'Outfit', sans-serif", color: '#1C1917' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#1C1917' }}>Pre-Wedding & Love Story Albums</h2>
          <p style={{ color: '#78716C', fontWeight: 700, fontSize: '0.9rem' }}>
            Manage photo albums and adventure stories displayed to your guests
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        {/* Create Album Form */}
        <div
          style={{
            background: '#FFFFFF',
            border: '3.5px solid #1C1917',
            borderRadius: '24px',
            padding: '2rem',
            boxShadow: '6px 6px 0px #1C1917',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.25rem' }}>
            <FolderPlus size={22} color="#FF5376" />
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1C1917' }}>Create New Album</h3>
          </div>

          <form onSubmit={handleCreateAlbum} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input
              type="text"
              placeholder="Album Title (e.g. Sunset Engagement)"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              style={{ padding: '0.75rem 1rem', borderRadius: '12px', border: '2px solid #1C1917', fontWeight: 700, outline: 'none' }}
            />
            <input
              type="text"
              placeholder="Cover Photo Image URL"
              value={newCoverUrl}
              onChange={(e) => setNewCoverUrl(e.target.value)}
              style={{ padding: '0.75rem 1rem', borderRadius: '12px', border: '2px solid #1C1917', fontWeight: 600, outline: 'none' }}
            />
            <textarea
              placeholder="Love Story Description / Memory Story..."
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              rows={3}
              style={{ padding: '0.75rem 1rem', borderRadius: '12px', border: '2px solid #1C1917', fontWeight: 600, outline: 'none', resize: 'vertical' }}
            />
            <button type="submit" className="btn btn-primary" style={{ padding: '10px 20px', gap: '6px' }}>
              <Plus size={16} /> Add New Album
            </button>
          </form>
        </div>

        {/* Add Photo to Active Album */}
        {activeAlbum && (
          <div
            style={{
              background: '#FFFFFF',
              border: '3.5px solid #1C1917',
              borderRadius: '24px',
              padding: '2rem',
              boxShadow: '6px 6px 0px #1C1917',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.25rem' }}>
              <ImageIcon size={22} color="#4ECDC4" />
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1C1917' }}>
                Add Photo to "{activeAlbum.title}"
              </h3>
            </div>

            <form onSubmit={handleAddPhoto} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <input
                type="text"
                placeholder="Photo Image URL"
                value={newPhotoUrl}
                onChange={(e) => setNewPhotoUrl(e.target.value)}
                style={{ padding: '0.75rem 1rem', borderRadius: '12px', border: '2px solid #1C1917', fontWeight: 600, outline: 'none' }}
              />
              <input
                type="text"
                placeholder="Photo Caption (e.g. Walking on the shore)"
                value={newPhotoCaption}
                onChange={(e) => setNewPhotoCaption(e.target.value)}
                style={{ padding: '0.75rem 1rem', borderRadius: '12px', border: '2px solid #1C1917', fontWeight: 700, outline: 'none' }}
              />
              <button type="submit" className="btn btn-secondary" style={{ padding: '10px 20px', gap: '6px' }}>
                <Plus size={16} /> Add Photo to Album
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Album Selector Tabs & Photo Grid */}
      <div style={{ marginTop: '3rem' }}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          {albums.map((alb) => (
            <button
              key={alb.id}
              onClick={() => setActiveAlbumId(alb.id)}
              style={{
                padding: '10px 20px',
                borderRadius: '14px',
                border: '2.5px solid #1C1917',
                background: activeAlbumId === alb.id ? '#FF5376' : '#FFFFFF',
                color: activeAlbumId === alb.id ? '#FFFFFF' : '#1C1917',
                boxShadow: activeAlbumId === alb.id ? '4px 4px 0px #1C1917' : '2px 2px 0px #1C1917',
                fontWeight: 800,
                cursor: 'pointer',
                fontSize: '0.95rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Layers size={16} /> {alb.title} ({alb.photos.length})
            </button>
          ))}
        </div>

        {/* Photos Grid inside Selected Album */}
        {activeAlbum && (
          <div
            style={{
              background: '#FFFDF9',
              border: '3.5px solid #1C1917',
              borderRadius: '24px',
              padding: '2rem',
              boxShadow: '6px 6px 0px #1C1917',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
              <div>
                <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#1C1917' }}>{activeAlbum.title}</h3>
                <p style={{ color: '#78716C', fontWeight: 600, fontSize: '0.95rem' }}>{activeAlbum.description}</p>
              </div>
              {albums.length > 1 && (
                <button
                  onClick={() => handleDeleteAlbum(activeAlbum.id)}
                  className="btn btn-secondary btn-sm"
                  style={{ color: '#FF4757', border: '2px solid #1C1917' }}
                >
                  <Trash2 size={14} /> Delete Album
                </button>
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.5rem' }}>
              {activeAlbum.photos.map((photo) => (
                <div
                  key={photo.id}
                  style={{
                    background: '#FFFFFF',
                    border: '2.5px solid #1C1917',
                    borderRadius: '16px',
                    padding: '10px',
                    boxShadow: '3px 3px 0px #1C1917',
                    position: 'relative',
                  }}
                >
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '10px', border: '1.5px solid #1C1917' }}
                  />
                  <p style={{ fontWeight: 700, fontSize: '0.85rem', color: '#1C1917', marginTop: '8px', textAlign: 'center' }}>
                    {photo.caption}
                  </p>
                  <button
                    onClick={() => handleDeletePhoto(photo.id)}
                    style={{
                      position: 'absolute',
                      top: '16px',
                      right: '16px',
                      background: '#FF4757',
                      color: '#FFFFFF',
                      border: '1.5px solid #1C1917',
                      borderRadius: '50%',
                      width: '28px',
                      height: '28px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
