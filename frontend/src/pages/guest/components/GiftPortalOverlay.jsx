import { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Copy, CheckCheck, Gift, Heart, Send } from 'lucide-react';

export default function GiftPortalOverlay({ qrCodes }) {
  const [copied, setCopied] = useState(null);
  const [wishingNote, setWishingNote] = useState('');
  const [guestName, setGuestName] = useState('');
  const [sentNote, setSentNote] = useState(false);

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleSendWishing = (e) => {
    e.preventDefault();
    if (!wishingNote.trim()) return;
    setSentNote(true);
    setTimeout(() => {
      setWishingNote('');
      setSentNote(false);
    }, 4000);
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
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{
          width: '100%',
          maxWidth: '760px',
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
            margin: '0 auto 1.5rem',
          }}
        >
          <Gift size={28} color="#1C1917" />
        </div>

        <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#1C1917', marginBottom: '0.25rem' }}>
          Gift & Well Wishes Registry
        </h2>
        <p style={{ color: '#78716C', fontWeight: 700, fontSize: '0.9rem', marginBottom: '2.5rem', textTransform: 'uppercase' }}>
          Your presence is our greatest gift
        </p>

        {/* Bank KHQR List */}
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '2.5rem' }}>
          {qrCodes?.map((qr, i) => (
            <div
              key={qr.id || i}
              style={{
                background: '#FFFDF9',
                border: '2.5px solid #1C1917',
                borderRadius: '16px',
                padding: '1.5rem',
                textAlign: 'center',
                color: '#1C1917',
                flex: '1 1 260px',
                maxWidth: '300px',
                boxShadow: '3px 3px 0px #1C1917',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#FF5376',
                  fontSize: '0.9rem',
                  fontWeight: 800,
                  marginBottom: '1rem',
                  textTransform: 'uppercase',
                }}
              >
                <CreditCard size={16} /> {qr.bankName}
              </div>

              {qr.qrImageUrl && (
                <div style={{ marginBottom: '1rem', background: '#FFFFFF', padding: '10px', borderRadius: '12px', border: '2px solid #1C1917', display: 'inline-block' }}>
                  <img src={qr.qrImageUrl} alt={`${qr.bankName} QR`} style={{ width: '160px', height: '160px', objectFit: 'contain' }} />
                </div>
              )}

              <p style={{ fontWeight: 800, fontSize: '1.05rem', color: '#1C1917', marginBottom: '0.4rem' }}>{qr.accountName}</p>
              {qr.accountNumber && (
                <button
                  onClick={() => copyToClipboard(qr.accountNumber, qr.id)}
                  className="btn btn-secondary btn-sm"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    marginTop: '0.25rem',
                  }}
                >
                  {qr.accountNumber}
                  {copied === qr.id ? <CheckCheck size={14} color="#06D6A0" /> : <Copy size={14} />}
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Digital Wishing Envelope Note Drawer */}
        <div
          style={{
            background: '#FFEBF0',
            border: '2.5px solid #1C1917',
            boxShadow: '4px 4px 0px #1C1917',
            borderRadius: '20px',
            padding: '1.75rem 1.5rem',
            textAlign: 'left',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
            <Heart size={22} color="#FF5376" fill="#FF5376" />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1C1917' }}>Send a Digital Wishing Envelope Note</h3>
          </div>

          {sentNote ? (
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} style={{ padding: '1rem 0', textAlign: 'center' }}>
              <CheckCheck size={40} color="#06D6A0" style={{ margin: '0 auto 0.5rem' }} />
              <p style={{ fontWeight: 800, fontSize: '1.1rem', color: '#1C1917' }}>Wishing Envelope Note Sent to Couple!</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSendWishing} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <input
                type="text"
                placeholder="Your Name (Optional)"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                style={{
                  padding: '0.75rem 1rem',
                  borderRadius: '12px',
                  border: '2px solid #1C1917',
                  fontWeight: 700,
                  outline: 'none',
                  background: '#FFFFFF',
                }}
              />
              <textarea
                placeholder="Write your blessing or wishing note for the couple..."
                value={wishingNote}
                onChange={(e) => setWishingNote(e.target.value)}
                rows={3}
                style={{
                  padding: '0.75rem 1rem',
                  borderRadius: '12px',
                  border: '2px solid #1C1917',
                  fontWeight: 600,
                  outline: 'none',
                  background: '#FFFFFF',
                  resize: 'vertical',
                }}
              />
              <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start', padding: '10px 22px', gap: '6px' }}>
                <Send size={16} /> Send Wishing Note
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </section>
  );
}
