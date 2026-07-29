import { useState } from 'react';
import { motion } from 'framer-motion';
import { Megaphone, Plus, Trash2, Pin, Sparkles, Send } from 'lucide-react';

export default function AnnouncementsManager() {
  const [announcements, setAnnouncements] = useState([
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
  ]);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tag, setTag] = useState('ANNOUNCEMENT');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    const newNotice = {
      id: Date.now(),
      title,
      content,
      tag,
      color: tag === 'PINNED NOTICE' ? '#FF5376' : tag === 'FUN TIP' ? '#FFD166' : '#4ECDC4',
    };
    setAnnouncements([newNotice, ...announcements]);
    setTitle('');
    setContent('');
  };

  const handleDelete = (id) => {
    setAnnouncements(announcements.filter((a) => a.id !== id));
  };

  return (
    <div
      style={{
        background: '#FFFFFF',
        border: '3.5px solid #1C1917',
        borderRadius: '24px',
        padding: '2rem',
        boxShadow: '6px 6px 0px #1C1917',
        fontFamily: "'Fredoka', 'Outfit', sans-serif",
        color: '#1C1917',
        marginBottom: '2rem',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
        <div
          style={{
            width: '42px',
            height: '42px',
            background: '#FFD166',
            border: '2.5px solid #1C1917',
            boxShadow: '3px 3px 0px #1C1917',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Megaphone size={20} color="#1C1917" />
        </div>
        <div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1C1917' }}>Live Guest Announcements</h3>
          <p style={{ color: '#78716C', fontSize: '0.85rem', fontWeight: 700 }}>Broadcast notices directly to all guest portals</p>
        </div>
      </div>

      {/* Add New Notice Form */}
      <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem', background: '#FFFDF9', padding: '1.25rem', borderRadius: '16px', border: '2.5px solid #1C1917' }}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Announcement Title (e.g. Shuttle Bus Departure)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              flex: '1 1 240px',
              padding: '0.75rem 1rem',
              borderRadius: '12px',
              border: '2px solid #1C1917',
              fontWeight: 700,
              outline: 'none',
            }}
          />
          <select
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            style={{
              padding: '0.75rem 1rem',
              borderRadius: '12px',
              border: '2px solid #1C1917',
              fontWeight: 700,
              background: '#FFFFFF',
              outline: 'none',
              cursor: 'pointer',
            }}
          >
            <option value="PINNED NOTICE">Pinned Notice</option>
            <option value="FUN TIP">Fun Tip</option>
            <option value="URGENT UPDATE">Urgent Update</option>
          </select>
        </div>

        <textarea
          placeholder="Details for your guests..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={2}
          style={{
            padding: '0.75rem 1rem',
            borderRadius: '12px',
            border: '2px solid #1C1917',
            fontWeight: 600,
            outline: 'none',
            resize: 'vertical',
          }}
        />

        <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start', padding: '8px 20px', gap: '6px' }}>
          <Send size={16} /> Broadcast Notice
        </button>
      </form>

      {/* Broadcasted List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {announcements.map((item) => (
          <div
            key={item.id}
            style={{
              background: '#FFFFFF',
              border: '2px solid #1C1917',
              borderRadius: '14px',
              padding: '1rem 1.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div>
              <span
                style={{
                  background: item.color,
                  color: item.color === '#FFD166' ? '#1C1917' : '#FFFFFF',
                  border: '1.5px solid #1C1917',
                  borderRadius: '9999px',
                  padding: '2px 8px',
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  marginRight: '8px',
                }}
              >
                {item.tag}
              </span>
              <strong style={{ fontSize: '1.05rem', color: '#1C1917' }}>{item.title}</strong>
              <p style={{ color: '#4A4A4A', fontSize: '0.9rem', marginTop: '4px', fontWeight: 600 }}>{item.content}</p>
            </div>
            <button
              onClick={() => handleDelete(item.id)}
              style={{ background: '#FFEBF0', border: '2px solid #1C1917', borderRadius: '8px', padding: '6px', cursor: 'pointer', color: '#FF4757' }}
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
