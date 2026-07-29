import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Crown, Heart, Volume2 } from 'lucide-react';

export default function OpeningIntro({ guest, onStart }) {
  const [isOpen, setIsOpen] = useState(false);
  const canvasRef = useRef(null);

  // Confetti Particle Burst on Seal Click
  const triggerConfetti = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const colors = ['#FFD166', '#FF5376', '#4ECDC4', '#9D4EDD', '#06D6A0', '#FFFFFF'];

    for (let i = 0; i < 70; i++) {
      particles.push({
        x: canvas.width / 2,
        y: canvas.height / 2 + 50,
        vx: (Math.random() - 0.5) * 14,
        vy: (Math.random() - 0.8) * 16,
        size: Math.random() * 10 + 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        vr: (Math.random() - 0.5) * 10,
        opacity: 1,
      });
    }

    let animationFrame;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;

      particles.forEach((p) => {
        if (p.opacity <= 0) return;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.4; // gravity
        p.rotation += p.vr;
        p.opacity -= 0.015;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.fillStyle = p.color;
        ctx.strokeStyle = '#1C1917';
        ctx.lineWidth = 2;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.strokeRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      });

      if (alive) {
        animationFrame = requestAnimationFrame(render);
      }
    };

    render();
  };

  const handleOpenEnvelope = () => {
    if (isOpen) return;
    setIsOpen(true);
    triggerConfetti();
    setTimeout(() => {
      onStart();
    }, 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        backgroundColor: '#FAF7F2',
        backgroundImage:
          'radial-gradient(rgba(255, 83, 118, 0.15) 15%, transparent 16%), radial-gradient(rgba(78, 205, 196, 0.15) 15%, transparent 16%)',
        backgroundSize: '48px 48px',
        backgroundPosition: '0 0, 24px 24px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        textAlign: 'center',
        fontFamily: "'Fredoka', 'Outfit', sans-serif",
      }}
    >
      {/* Particle Canvas for Celebration Sparkle Blast */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 120,
        }}
      />

      {/* Main 3D Interactive Royal Envelope Box */}
      <div
        style={{
          perspective: '1200px',
          width: '100%',
          maxWidth: '440px',
          zIndex: 110,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30, rotateX: 10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            position: 'relative',
            background: '#FFFFFF',
            border: '4px solid #1C1917',
            borderRadius: '24px',
            padding: '3rem 2rem 2.5rem',
            boxShadow: '8px 8px 0px #1C1917, 0 20px 40px rgba(0,0,0,0.08)',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Top VIP Crown Badge */}
          <div
            style={{
              position: 'absolute',
              top: '-24px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'linear-gradient(135deg, #FFD166 0%, #FFC107 100%)',
              border: '3px solid #1C1917',
              boxShadow: '3px 3px 0px #1C1917',
              borderRadius: '9999px',
              padding: '6px 18px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.85rem',
              fontWeight: 800,
              color: '#1C1917',
              whiteSpace: 'nowrap',
            }}
          >
            <Crown size={18} /> VIP Royal Invitation
          </div>

          <p
            style={{
              fontSize: '0.85rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '0.5rem',
              color: '#FF5376',
              marginTop: '0.5rem',
            }}
          >
            Specially Prepared For
          </p>

          <h1
            style={{
              fontSize: '2.25rem',
              fontWeight: 800,
              marginBottom: '2rem',
              color: '#1C1917',
              lineHeight: 1.2,
            }}
          >
            {guest?.fullName || 'Honored Guest'}
          </h1>

          {/* Interactive 3D Wax Seal Button */}
          <div style={{ position: 'relative', margin: '0 auto 2rem', width: '110px', height: '110px' }}>
            <motion.div
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={handleOpenEnvelope}
              style={{
                width: '110px',
                height: '110px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #FF5376 0%, #FF4757 100%)',
                border: '4px solid #1C1917',
                boxShadow: '5px 5px 0px #1C1917, inset 0 2px 0 rgba(255,255,255,0.4)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              <div
                style={{
                  width: '82px',
                  height: '82px',
                  borderRadius: '50%',
                  border: '2.5px dashed #FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'column',
                  gap: '2px',
                }}
              >
                <Sparkles size={30} color="#FFFFFF" />
                <span style={{ fontSize: '0.65rem', fontWeight: 800, color: '#FFFFFF', letterSpacing: '0.05em' }}>
                  TAP SEAL
                </span>
              </div>
            </motion.div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleOpenEnvelope}
            className="btn btn-primary"
            style={{
              width: '100%',
              padding: '1rem',
              fontSize: '1.05rem',
              justifyContent: 'center',
            }}
          >
            {isOpen ? 'Unsealing Invitation...' : 'Break Seal & Open Invitation'}
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}
