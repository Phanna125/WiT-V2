import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Camera, CheckCheck } from 'lucide-react';
import api from '../../../services/api';

export default function GalleryOverlay({ wedding, guest }) {
  const [uploading, setUploading] = useState(false);
  const [uploadCount, setUploadCount] = useState(0);
  const fileInputRef = useRef(null);

  const handleFiles = async (files) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    let count = 0;
    for (const file of files) {
      try {
        await api.uploadMedia(wedding.id, file, guest.fullName, guest.id);
        count++;
      } catch (err) {
        console.error('Upload failed:', err);
      }
    }
    setUploadCount((prev) => prev + count);
    setUploading(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    handleFiles(Array.from(e.dataTransfer.files));
  };

  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '4rem 1rem',
      position: 'relative',
      zIndex: 10,
    }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--overlay-font-size-title, 2.5rem)', color: '#fff', marginBottom: '0.5rem', textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}
        >
          Shared Memories
        </motion.h2>
        <p style={{ color: '#fff', opacity: 0.8 }}>Upload your favorite moments from today</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => !uploading && fileInputRef.current?.click()}
        style={{
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(20px)',
          border: '2px dashed rgba(255,255,255,0.2)',
          borderRadius: '32px',
          padding: 'var(--overlay-padding-timeline, 4rem 2rem)',
          textAlign: 'center',
          maxWidth: '600px',
          width: '100%',
          color: '#fff',
          cursor: uploading ? 'default' : 'pointer',
          transition: 'all 0.3s ease',
          boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
        }}
        onMouseOver={e => !uploading && (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
        onMouseOut={e => !uploading && (e.currentTarget.style.background = 'rgba(255,255,255,0.05)')}
      >
        <input ref={fileInputRef} type="file" accept="image/*,video/*" multiple
          onChange={(e) => handleFiles(Array.from(e.target.files))}
          style={{ display: 'none' }} />

        {uploading ? (
          <div>
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}>
              <Upload size={48} opacity={0.8} style={{ margin: '0 auto 1.5rem' }} />
            </motion.div>
            <p style={{ fontSize: '1.25rem', fontWeight: 600 }}>Uploading beautiful memories...</p>
          </div>
        ) : (
          <div>
            <Camera size={48} opacity={0.8} style={{ margin: '0 auto 1.5rem' }} />
            <p style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>Tap to upload or drag & drop</p>
            <p style={{ opacity: 0.6, fontSize: '0.875rem' }}>High quality photos and videos are welcome</p>
          </div>
        )}
      </motion.div>

      {uploadCount > 0 && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }}
          style={{ 
            marginTop: '2rem', background: 'rgba(76,175,80,0.2)', 
            border: '1px solid rgba(76,175,80,0.3)', borderRadius: '30px', 
            padding: '12px 24px', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px'
          }}
        >
          <CheckCheck size={18} color="#4caf50" /> 
          {uploadCount} file{uploadCount !== 1 ? 's' : ''} uploaded successfully!
        </motion.div>
      )}
    </section>
  );
}
