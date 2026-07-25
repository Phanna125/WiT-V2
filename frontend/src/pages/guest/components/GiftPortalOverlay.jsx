import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Copy, CheckCheck } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, MeshTransmissionMaterial, Text, useTexture } from '@react-three/drei';

// Removed CrystalBox completely to focus on physical drawer

export default function GiftPortalOverlay({ qrCodes }) {
  const [copied, setCopied] = useState(null);

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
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
      {/* Drawer Container */}
      <motion.div
        initial={{ y: 200, opacity: 0, rotateX: 10 }}
        whileInView={{ y: 0, opacity: 1, rotateX: 0 }}
        viewport={{ once: true, margin: "0px" }}
        transition={{ duration: 1, type: "spring", bounce: 0.2 }}
        style={{
          width: '100%',
          maxWidth: '800px',
          background: 'linear-gradient(to bottom, rgba(30,30,30,0.9), rgba(15,15,15,0.95))',
          borderRadius: '16px 16px 0 0',
          border: '1px solid rgba(255,255,255,0.05)',
          borderBottom: 'none',
          boxShadow: '0 -20px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)',
          padding: 'var(--gift-portal-padding, 3rem 2rem)',
          transformOrigin: 'bottom center',
          perspective: '1000px'
        }}
      >
        {/* Drawer Handle */}
        <div style={{
          width: '60px', height: '4px', background: 'rgba(255,255,255,0.2)',
          borderRadius: '2px', margin: '0 auto 2rem auto', boxShadow: 'inset 0 1px 1px rgba(0,0,0,0.5)'
        }} />

        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--overlay-font-size-title, 2rem)', color: '#d4af37', marginBottom: '0.5rem', letterSpacing: '2px' }}>
            Gift Registry
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
            Your presence is our greatest gift
          </p>
        </div>

        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          {qrCodes?.map((qr, i) => (
            <div 
              key={qr.id || i}
              style={{
                background: 'rgba(0,0,0,0.4)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '12px',
                padding: '2rem',
                textAlign: 'center',
                color: '#fff',
                flex: '1 1 280px',
                maxWidth: '320px',
                boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.5)'
              }}
            >
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                color: '#d4af37', fontSize: '0.875rem', fontWeight: 600, marginBottom: '1.5rem',
                textTransform: 'uppercase', letterSpacing: '1px'
              }}>
                <CreditCard size={16} /> {qr.bankName}
              </div>

              {qr.qrImageUrl && (
                <div style={{ marginBottom: '1.5rem', background: '#fff', padding: '10px', borderRadius: '8px', display: 'inline-block' }}>
                  <img src={qr.qrImageUrl} alt={`${qr.bankName} QR`} style={{ width: '180px', height: '180px', objectFit: 'contain' }} />
                </div>
              )}

              <p style={{ fontWeight: 400, fontSize: '1.125rem', marginBottom: '0.5rem', fontFamily: 'var(--font-display)' }}>{qr.accountName}</p>
              {qr.accountNumber && (
                <button 
                  onClick={() => copyToClipboard(qr.accountNumber, qr.id)}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                    background: 'transparent', border: '1px solid rgba(212,175,55,0.3)',
                    borderRadius: '6px', padding: '8px 16px', cursor: 'pointer',
                    fontSize: '0.9rem', fontFamily: 'monospace', color: '#d4af37',
                    transition: 'all 0.2s',
                    marginTop: '0.5rem'
                  }}
                  onMouseOver={e => e.currentTarget.style.background = 'rgba(212,175,55,0.1)'}
                  onMouseOut={e => e.currentTarget.style.background = 'transparent'}
                >
                  {qr.accountNumber}
                  {copied === qr.id ? <CheckCheck size={16} color="#4caf50" /> : <Copy size={16} opacity={0.7} />}
                </button>
              )}
              {qr.description && <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', marginTop: '1rem' }}>{qr.description}</p>}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
