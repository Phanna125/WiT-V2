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
    <section
      style={{
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 1rem',
        position: 'relative',
        zIndex: 10,
        fontFamily: "'Fredoka', 'Outfit', sans-serif",
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ fontSize: '2.25rem', fontWeight: 800, color: '#1C1917', marginBottom: '0.25rem' }}
        >
          Shared Photo Memories
        </motion.h2>
        <p style={{ color: '#4A4A4A', fontWeight: 600 }}>Upload your favorite wedding moments</p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => !uploading && fileInputRef.current?.click()}
        style={{
          background: '#FFFFFF',
          border: '3.5px dashed #1C1917',
          borderRadius: '24px',
          padding: '3.5rem 2rem',
          textAlign: 'center',
          maxWidth: '560px',
          width: '100%',
          color: '#1C1917',
          cursor: uploading ? 'default' : 'pointer',
          boxShadow: '6px 6px 0px #1C1917',
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,video/*"
          multiple
          onChange={(e) => handleFiles(Array.from(e.target.files))}
          style={{ display: 'none' }}
        />

        {uploading ? (
          <div>
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}>
              <Upload size={44} color="#FF6584" style={{ margin: '0 auto 1.25rem' }} />
            </motion.div>
            <p style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1C1917' }}>Uploading memories...</p>
          </div>
        ) : (
          <div>
            <div
              style={{
                width: '64px',
                height: '64px',
                background: '#FFD166',
                border: '3px solid #1C1917',
                boxShadow: '3px 3px 0px #1C1917',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.25rem',
              }}
            >
              <Camera size={28} color="#1C1917" />
            </div>
            <p style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1C1917', marginBottom: '0.4rem' }}>Tap to upload or drag photos here</p>
            <p style={{ color: '#78716C', fontSize: '0.85rem', fontWeight: 700 }}>High-resolution photos & videos welcomed</p>
          </div>
        )}
      </motion.div>

      {uploadCount > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            marginTop: '1.5rem',
            background: '#06D6A0',
            border: '2.5px solid #1C1917',
            boxShadow: '3px 3px 0px #1C1917',
            borderRadius: '12px',
            padding: '10px 20px',
            color: '#FFFFFF',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <CheckCheck size={18} /> {uploadCount} photo{uploadCount !== 1 ? 's' : ''} uploaded successfully!
        </motion.div>
      )}
    </section>
  );
}
