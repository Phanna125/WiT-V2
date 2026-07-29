import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Heart, Sparkles } from 'lucide-react';

export default function WeddingCountdown({ targetDate = '2026-10-26T16:00:00' }) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const difference = +new Date(targetDate) - +new Date();
    let time = { days: 0, hours: 0, minutes: 0, seconds: 0 };

    if (difference > 0) {
      time = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return time;
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const units = [
    { label: 'Days', value: timeLeft.days, color: '#FF5376' },
    { label: 'Hours', value: timeLeft.hours, color: '#FFD166' },
    { label: 'Minutes', value: timeLeft.minutes, color: '#4ECDC4' },
    { label: 'Seconds', value: timeLeft.seconds, color: '#9D4EDD' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
        margin: '2rem 0',
        fontFamily: "'Fredoka', 'Outfit', sans-serif",
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          background: '#FFE5EC',
          border: '2px solid #1C1917',
          borderRadius: '9999px',
          padding: '4px 14px',
          fontSize: '0.85rem',
          fontWeight: 800,
          color: '#FF5376',
          boxShadow: '2px 2px 0px #1C1917',
        }}
      >
        <Clock size={14} /> Countdown to the Big Day
      </div>

      <div
        style={{
          display: 'flex',
          gap: '1rem',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {units.map((unit) => (
          <div
            key={unit.label}
            style={{
              background: '#FFFFFF',
              border: '3.5px solid #1C1917',
              boxShadow: '5px 5px 0px #1C1917',
              borderRadius: '20px',
              padding: '1rem 1.25rem',
              minWidth: '90px',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontSize: '2.25rem',
                fontWeight: 800,
                color: unit.color,
                lineHeight: 1,
                marginBottom: '0.25rem',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
              }}
            >
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={unit.value}
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                >
                  {String(unit.value).padStart(2, '0')}
                </motion.span>
              </AnimatePresence>
            </div>
            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 800,
                color: '#78716C',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
