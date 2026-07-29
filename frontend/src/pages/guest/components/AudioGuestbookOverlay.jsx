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
    <section
      style={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 1rem',
        position: 'relative',
        zIndex: 10,
        fontFamily: "'Fredoka', 'Outfit', sans-serif",
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        style={{
          background: '#FFFFFF',
          border: '3.5px solid #1C1917',
          borderRadius: '24px',
          padding: '3rem 2rem',
          textAlign: 'center',
          maxWidth: '500px',
          width: '100%',
          color: '#1C1917',
          boxShadow: '6px 6px 0px #1C1917, 0 15px 35px rgba(0,0,0,0.06)',
        }}
      >
        <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#1C1917', marginBottom: '0.4rem' }}>
          Audio Guestbook
        </h2>
        <p style={{ color: '#4A4A4A', fontWeight: 600, marginBottom: '2.5rem' }}>Leave a voice message for the couple</p>

        {uploaded ? (
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
            <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: '#06D6A0', border: '3px solid #1C1917', boxShadow: '4px 4px 0px #1C1917', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
              <CheckCheck size={36} color="#FFFFFF" />
            </div>
            <p style={{ fontWeight: 800, fontSize: '1.25rem', color: '#1C1917', marginBottom: '1.5rem' }}>Voice Message Sent!</p>
            <button onClick={reset} className="btn btn-secondary">
              Record Another
            </button>
          </motion.div>
        ) : audioUrl ? (
          <div>
            <audio src={audioUrl} controls style={{ width: '100%', marginBottom: '1.5rem', borderRadius: '12px' }} />
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button onClick={reset} className="btn btn-ghost" style={{ flex: 1 }}>
                Retake
              </button>
              <button onClick={uploadAudio} disabled={uploading} className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                {uploading ? 'Sending...' : 'Send Message'} {!uploading && <Send size={16} />}
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div style={{ position: 'relative', display: 'inline-block', marginBottom: '1.5rem' }}>
              <button
                onClick={recording ? stopRecording : startRecording}
                style={{
                  width: '90px',
                  height: '90px',
                  borderRadius: '50%',
                  border: '3.5px solid #1C1917',
                  boxShadow: '4px 4px 0px #1C1917',
                  cursor: 'pointer',
                  background: recording ? '#FF4757' : '#FFD166',
                  color: recording ? '#FFFFFF' : '#1C1917',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.15s ease',
                }}
              >
                {recording ? <Square size={32} /> : <Mic size={32} />}
              </button>
            </div>

            {recording ? (
              <div>
                <p style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.25rem', color: '#FF4757' }}>
                  {formatTime(duration)}
                </p>
                <p style={{ color: '#78716C', fontSize: '0.85rem', fontWeight: 700 }}>Recording live...</p>
              </div>
            ) : (
              <p style={{ color: '#78716C', fontSize: '0.9rem', fontWeight: 700 }}>Tap microphone to start recording</p>
            )}
          </div>
        )}
      </motion.div>
    </section>
  );
}
