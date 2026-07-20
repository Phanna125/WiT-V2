import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Image, Mic, Play, Folder, ArrowLeft } from 'lucide-react';
import { useWeddingStore } from '../../store/useStore';

export default function MediaGallery() {
  const { currentWedding, audioGuestbook, mediaUploads, fetchAudioGuestbook, fetchMediaUploads } = useWeddingStore();
  const [tab, setTab] = useState('photos');
  const [selectedFolder, setSelectedFolder] = useState(null);

  useEffect(() => {
    if (currentWedding) {
      fetchMediaUploads(currentWedding.id);
      fetchAudioGuestbook(currentWedding.id);
    }
  }, [currentWedding]);

  const folders = useMemo(() => {
    const map = new Map();
    map.set('All Media', mediaUploads);
    mediaUploads.forEach(media => {
      const uploader = media.guestName || 'Anonymous';
      if (!map.has(uploader)) map.set(uploader, []);
      map.get(uploader).push(media);
    });
    return Array.from(map.entries()).map(([name, files]) => ({ name, files })).filter(f => f.files.length > 0);
  }, [mediaUploads]);

  const displayedPhotos = selectedFolder 
    ? folders.find(f => f.name === selectedFolder)?.files || []
    : [];

  return (
    <div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: 'var(--space-xl)' }}>
        <span className="gradient-text">Media Gallery</span>
      </h2>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 'var(--space-sm)', marginBottom: 'var(--space-xl)' }}>
        {['photos', 'audio'].map((t) => (
          <button key={t} className={`btn ${tab === t ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => { setTab(t); setSelectedFolder(null); }}>
            {t === 'photos' ? <Image size={16} /> : <Mic size={16} />}
            {t === 'photos' ? `Photos (${mediaUploads.length})` : `Audio (${audioGuestbook.length})`}
          </button>
        ))}
      </div>

      {/* Photos View */}
      {tab === 'photos' && (
        <div>
          {mediaUploads.length === 0 ? (
            <EmptyState icon={Image} message="No photos uploaded yet" />
          ) : !selectedFolder ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 'var(--space-lg)' }}>
              {folders.map((folder, i) => (
                <motion.div key={folder.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  onClick={() => setSelectedFolder(folder.name)}
                  className="glass-card" style={{ padding: 'var(--space-xl) var(--space-md)', textAlign: 'center', cursor: 'pointer', borderRadius: 'var(--radius-lg)' }}>
                  <Folder size={48} color="var(--accent)" style={{ margin: '0 auto var(--space-sm)' }} />
                  <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>{folder.name}</h3>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{folder.files.length} items</p>
                </motion.div>
              ))}
            </div>
          ) : (
            <div>
              <button className="btn btn-ghost" style={{ marginBottom: 'var(--space-lg)' }} onClick={() => setSelectedFolder(null)}>
                <ArrowLeft size={16} /> Back to Folders
              </button>
              <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--space-md)' }}>{selectedFolder}</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 'var(--space-md)' }}>
                {displayedPhotos.map((media, i) => (
                  <motion.div key={media.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.03 }} className="glass-card"
                    style={{ overflow: 'hidden', borderRadius: 'var(--radius-lg)' }}>
                    {media.fileType?.startsWith('image') ? (
                      <img src={media.fileUrl} alt={media.caption || 'Upload'}
                        style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                    ) : (
                      <div style={{ width: '100%', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--border-color)' }}>
                        <Play size={48} color="var(--text-muted)" />
                      </div>
                    )}
                    <div style={{ padding: 'var(--space-md)' }}>
                      {media.guestName && <p style={{ fontSize: '0.8125rem', fontWeight: 500 }}>{media.guestName}</p>}
                      {media.caption && <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{media.caption}</p>}
                      <p style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                        {new Date(media.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Audio List */}
      {tab === 'audio' && (
        <div style={{ display: 'grid', gap: 'var(--space-md)' }}>
          {audioGuestbook.length > 0 ? audioGuestbook.map((audio, i) => (
            <motion.div key={audio.id} initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }} className="glass-card" style={{ padding: 'var(--space-lg)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                <div style={{
                  width: '48px', height: '48px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--color-brand-pink), var(--color-brand-purple))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <Mic size={20} color="white" />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 600, fontSize: '0.9375rem' }}>{audio.guestName || 'Anonymous Guest'}</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {audio.durationSeconds ? `${Math.floor(audio.durationSeconds / 60)}:${String(audio.durationSeconds % 60).padStart(2, '0')}` : '—'}
                    {' • '}{new Date(audio.createdAt).toLocaleString()}
                  </p>
                  <audio src={audio.fileUrl} controls style={{ width: '100%', marginTop: 'var(--space-sm)', height: '32px' }} />
                </div>
              </div>
            </motion.div>
          )) : (
            <EmptyState icon={Mic} message="No voice messages yet" />
          )}
        </div>
      )}
    </div>
  );
}

function EmptyState({ icon: Icon, message }) {
  return (
    <div style={{ textAlign: 'center', padding: 'var(--space-3xl) 0', color: 'var(--text-muted)' }}>
      <Icon size={48} style={{ opacity: 0.3, marginBottom: 'var(--space-md)' }} />
      <p>{message}</p>
    </div>
  );
}
