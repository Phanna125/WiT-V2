import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Send, CheckCheck, Clock, Lock } from 'lucide-react';
import api from '../../../services/api';

export default function RSVPOverlay({ events, rsvps, token, guest, onUpdate }) {
  const [isUnsealed, setIsUnsealed] = useState(false);
  const [responses, setResponses] = useState({});
  const [dietary, setDietary] = useState(guest?.dietaryRestrictions || '');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!rsvps) return;
    const initial = {};
    rsvps.forEach((r) => {
      initial[r.eventId] = { status: r.status, plusOneCount: r.plusOneCount || 0 };
    });
    setResponses(initial);
  }, [rsvps]);

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const eventRsvps = Object.entries(responses).map(([eventId, data]) => ({
        eventId: parseInt(eventId),
        status: data.status,
        plusOneCount: data.plusOneCount || 0,
      }));

      await api.submitRsvp(token, { dietaryRestrictions: dietary, notes, eventRsvps });
      setSubmitted(true);
      setTimeout(() => onUpdate && onUpdate(), 1500);
    } catch (err) {
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '4rem 1rem',
      position: 'relative',
      zIndex: 10,
    }}>
      <AnimatePresence mode="wait">
        {!isUnsealed ? (
          <motion.div
            key="seal"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5, filter: 'blur(10px)' }}
            transition={{ duration: 0.8 }}
            style={{ textAlign: 'center', cursor: 'pointer' }}
            onClick={() => setIsUnsealed(true)}
          >
            <div style={{
              width: '120px', height: '120px', borderRadius: '50%',
              background: 'radial-gradient(circle at 30% 30%, #a61c1c, #590000)',
              boxShadow: '0 10px 30px rgba(0,0,0,0.5), inset 0 0 20px rgba(0,0,0,0.5)',
              margin: '0 auto 2rem',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '2px solid rgba(255,255,255,0.1)',
              position: 'relative'
            }}>
              {/* Fake wax seal emblem */}
              <div style={{
                width: '90px', height: '90px', borderRadius: '50%',
                border: '2px dashed rgba(255,255,255,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-script)', fontSize: '2.5rem', color: 'rgba(255,255,255,0.8)'
              }}>
                W
              </div>
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: '#fff', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Confirm Attendance
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.6)', marginTop: '0.5rem', fontSize: '0.875rem' }}>
              Tap to break the seal
            </p>
          </motion.div>
        ) : (
          <motion.div 
            key="form"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{
              background: 'rgba(20, 20, 20, 0.8)',
              backdropFilter: 'blur(30px)',
              WebkitBackdropFilter: 'blur(30px)',
              border: '1px solid #d4af37', // Gold trim for unboxing feel
              borderRadius: '8px',
              padding: 'var(--overlay-padding-timeline, 3rem)',
              maxWidth: '600px',
              width: '100%',
              boxShadow: '0 40px 80px rgba(0,0,0,0.5)',
              color: '#fff',
            }}
          >
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 0.5 }}>
                  <CheckCheck size={64} color="#d4af37" style={{ margin: '0 auto' }} />
                </motion.div>
                <h2 style={{ fontFamily: 'var(--font-display)', marginTop: '2rem', fontSize: '2rem' }}>Thank You!</h2>
                <p style={{ opacity: 0.8, marginTop: '0.5rem' }}>Your response has been beautifully recorded.</p>
              </div>
            ) : (
              <>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--overlay-font-size-title, 2.5rem)', marginBottom: '0.5rem', color: '#d4af37' }}>RSVP</h2>
                  <p style={{ opacity: 0.7 }}>We eagerly await your reply.</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                  {events?.map((event) => {
                    const response = responses[event.id] || { status: 'PENDING', plusOneCount: 0 };
                    return (
                      <div key={event.id} style={{ 
                        background: 'rgba(255,255,255,0.03)', 
                        padding: '1.5rem', 
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.05)'
                      }}>
                        <h4 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>{event.name}</h4>
                        {event.startTime && (
                          <p style={{ fontSize: '0.875rem', opacity: 0.6, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <Clock size={14} /> {new Date(event.startTime).toLocaleString()}
                          </p>
                        )}

                        <div style={{ display: 'flex', gap: '1rem' }}>
                          {['ATTENDING', 'DECLINED'].map((status) => {
                            const isSelected = response.status === status;
                            const isAttending = status === 'ATTENDING';
                            return (
                              <button 
                                key={status} 
                                onClick={() => setResponses(prev => ({ ...prev, [event.id]: { ...prev[event.id], status } }))}
                                style={{
                                  flex: 1, 
                                  padding: '1rem', 
                                  borderRadius: '4px',
                                  border: `1px solid ${isSelected ? '#d4af37' : 'rgba(255,255,255,0.2)'}`,
                                  background: isSelected ? 'rgba(212, 175, 55, 0.1)' : 'transparent',
                                  color: isSelected ? '#d4af37' : '#fff',
                                  cursor: 'pointer', 
                                  fontWeight: 600, 
                                  display: 'flex', 
                                  alignItems: 'center', 
                                  justifyContent: 'center', 
                                  gap: '8px',
                                  transition: 'all 0.3s ease',
                                }}
                              >
                                {isAttending ? <Check size={18} /> : <X size={18} />}
                                {isAttending ? 'Joyfully Accept' : 'Regretfully Decline'}
                              </button>
                            );
                          })}
                        </div>

                        {response.status === 'ATTENDING' && guest?.plusOneAllowed && (
                          <motion.div 
                            initial={{ opacity: 0, height: 0 }} 
                            animate={{ opacity: 1, height: 'auto' }}
                            style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}
                          >
                            <label style={{ fontSize: '0.875rem', opacity: 0.8 }}>Additional Guests (Plus ones):</label>
                            <input 
                              type="number" 
                              min="0" 
                              max="5" 
                              value={response.plusOneCount || 0}
                              onChange={(e) => setResponses(prev => ({
                                ...prev, [event.id]: { ...prev[event.id], plusOneCount: parseInt(e.target.value) || 0 }
                              }))}
                              style={{ 
                                width: '80px', padding: '8px 12px', textAlign: 'center',
                                background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.2)',
                                color: '#fff', borderRadius: '4px', outline: 'none'
                              }} 
                            />
                          </motion.div>
                        )}
                      </div>
                    );
                  })}

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', opacity: 0.8, fontSize: '0.875rem' }}>Dietary Restrictions</label>
                      <input 
                        type="text" 
                        placeholder="Vegetarian, allergies, etc."
                        value={dietary} 
                        onChange={(e) => setDietary(e.target.value)}
                        style={{
                          width: '100%', padding: '1rem', background: 'rgba(0,0,0,0.3)',
                          border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '4px', outline: 'none'
                        }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', opacity: 0.8, fontSize: '0.875rem' }}>Notes for the Couple</label>
                      <textarea 
                        placeholder="Any message for the happy couple..."
                        value={notes} 
                        onChange={(e) => setNotes(e.target.value)} 
                        rows={3}
                        style={{
                          width: '100%', padding: '1rem', background: 'rgba(0,0,0,0.3)',
                          border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '4px', outline: 'none', resize: 'vertical'
                        }}
                      />
                    </div>
                  </div>

                  <button 
                    onClick={handleSubmit} 
                    disabled={submitting}
                    style={{
                      width: '100%', padding: '1.25rem', marginTop: '1rem',
                      background: '#d4af37',
                      border: 'none', borderRadius: '4px', color: '#000', fontWeight: 600, fontSize: '1rem',
                      cursor: submitting ? 'not-allowed' : 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                      transition: 'transform 0.2s'
                    }}
                    onMouseOver={e => !submitting && (e.currentTarget.style.transform = 'scale(1.02)')}
                    onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    {submitting ? 'Sending...' : 'Send RSVP'}
                    {!submitting && <Send size={18} />}
                  </button>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
