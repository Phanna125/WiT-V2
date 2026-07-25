import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mic, Square, Send, CheckCheck, Play } from 'lucide-react';
import api from '../../../services/api';

export default function AudioGuestbookOverlay({ wedding, guest }) {
  const [recording, setRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);
  const [audioUrl, setAudioUrl] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [duration, setDuration] = useState(0);
  const mediaRecorder = useRef(null);
  const chunks = useRef([]);
  const timerRef = useRef(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder.current = new MediaRecorder(stream);
      chunks.current = [];

      mediaRecorder.current.ondataavailable = (e) => chunks.current.push(e.data);
      mediaRecorder.current.onstop = () => {
        const blob = new Blob(chunks.current, { type: 'audio/webm' });
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };

      mediaRecorder.current.start();
      setRecording(true);
      setDuration(0);
      timerRef.current = setInterval(() => setDuration((d) => d + 1), 1000);
    } catch (err) {
      alert('Could not access microphone. Please allow microphone access.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorder.current && mediaRecorder.current.state !== 'inactive') {
      mediaRecorder.current.stop();
    }
    setRecording(false);
    clearInterval(timerRef.current);
  };

  const uploadAudio = async () => {
    if (!audioBlob) return;
    setUploading(true);
    try {
      const file = new File([audioBlob], `guestbook-${Date.now()}.webm`, { type: 'audio/webm' });
      await api.uploadAudio(wedding.id, file, guest.fullName, guest.id, duration);
      setUploaded(true);
    } catch (err) {
      alert('Upload failed: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  const reset = () => {
    setAudioBlob(null);
    setAudioUrl(null);
    setUploaded(false);
    setDuration(0);
  };

  const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <section style={{
      minHeight: '80vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '4rem 1rem',
      position: 'relative',
      zIndex: 10,
    }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        style={{
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '32px',
          padding: 'var(--overlay-padding-timeline, 4rem 3rem)',
          textAlign: 'center',
          maxWidth: '500px',
          width: '100%',
          color: '#fff',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
        }}
      >
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--overlay-font-size-title, 2.5rem)', marginBottom: '1rem', textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>
          Audio Guestbook
        </h2>
        <p style={{ opacity: 0.8, marginBottom: '3rem' }}>Leave a heartfelt voice message for the couple.</p>

        {uploaded ? (
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(76,175,80,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
              <CheckCheck size={40} color="#4caf50" />
            </div>
            <p style={{ fontWeight: 600, fontSize: '1.25rem', marginBottom: '2rem' }}>Message Sent Beautifully!</p>
            <button 
              onClick={reset}
              style={{
                background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff', padding: '12px 24px', borderRadius: '30px', cursor: 'pointer',
                fontWeight: 600, transition: 'all 0.2s'
              }}
              onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
              onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
            >
              Record Another
            </button>
          </motion.div>
        ) : audioUrl ? (
          <div>
            <audio src={audioUrl} controls style={{ width: '100%', marginBottom: '2rem', borderRadius: '30px' }} />
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button 
                onClick={reset}
                style={{
                  background: 'transparent', border: '1px solid rgba(255,255,255,0.3)',
                  color: '#fff', padding: '12px 24px', borderRadius: '30px', cursor: 'pointer',
                  fontWeight: 600, flex: 1
                }}
              >
                Retake
              </button>
              <button 
                onClick={uploadAudio} 
                disabled={uploading}
                style={{
                  background: '#fff', border: 'none', color: '#000', padding: '12px 24px', 
                  borderRadius: '30px', cursor: 'pointer', fontWeight: 600, flex: 1,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                }}
              >
                {uploading ? 'Sending...' : 'Send'} {!uploading && <Send size={16} />}
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div style={{ position: 'relative', display: 'inline-block', marginBottom: '2rem' }}>
              {recording && (
                <motion.div 
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }} 
                  transition={{ repeat: Infinity, duration: 2 }}
                  style={{
                    position: 'absolute', inset: -20, borderRadius: '50%',
                    background: 'var(--color-error)', zIndex: -1
                  }}
                />
              )}
              <button
                onClick={recording ? stopRecording : startRecording}
                style={{
                  width: '100px', height: '100px', borderRadius: '50%', border: 'none', cursor: 'pointer',
                  background: recording
                    ? 'linear-gradient(135deg, #f44336, #d32f2f)'
                    : 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
                  color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: recording ? '0 10px 30px rgba(244,67,54,0.4)' : 'inset 0 1px 1px rgba(255,255,255,0.5)',
                  border: recording ? 'none' : '1px solid rgba(255,255,255,0.2)',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s'
                }}
                onMouseOver={e => !recording && (e.currentTarget.style.transform = 'scale(1.05)')}
                onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
              >
                {recording ? <Square size={36} /> : <Mic size={36} opacity={0.8} />}
              </button>
            </div>
            
            {recording ? (
              <div>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 600, marginBottom: '0.5rem', color: '#f44336' }}>
                  {formatTime(duration)}
                </p>
                <p style={{ opacity: 0.6, fontSize: '0.875rem' }}>Recording...</p>
              </div>
            ) : (
              <p style={{ opacity: 0.6, fontSize: '0.875rem' }}>Tap the microphone to start</p>
            )}
          </div>
        )}
      </motion.div>
    </section>
  );
}
