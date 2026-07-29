import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Send, CheckCheck, Clock, Sparkles } from 'lucide-react';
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
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 1rem',
        position: 'relative',
        zIndex: 10,
        fontFamily: "'Fredoka', 'Outfit', sans-serif",
      }}
    >
      <AnimatePresence mode="wait">
        {!isUnsealed ? (
          <motion.div
            key="seal"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.4 }}
            style={{ textAlign: 'center', cursor: 'pointer' }}
            onClick={() => setIsUnsealed(true)}
          >
            <div
              style={{
                width: '110px',
                height: '110px',
                borderRadius: '50%',
                background: '#FF5376',
                border: '4px solid #1C1917',
                boxShadow: '6px 6px 0px #1C1917',
                margin: '0 auto 1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  border: '3px dashed #1C1917',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Sparkles size={36} color="#FFFFFF" />
              </div>
            </div>
            <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#1C1917', marginBottom: '0.25rem' }}>
              Confirm Attendance
            </h3>
            <p style={{ color: '#78716C', fontWeight: 700, fontSize: '0.9rem' }}>
              Tap to open the RSVP card
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            style={{
              background: '#FFFFFF',
              border: '3.5px solid #1C1917',
              borderRadius: '24px',
              padding: '3rem 2.25rem',
              maxWidth: '580px',
              width: '100%',
              boxShadow: '6px 6px 0px #1C1917, 0 15px 35px rgba(0,0,0,0.06)',
              color: '#1C1917',
            }}
          >
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                <CheckCheck size={60} color="#06D6A0" style={{ margin: '0 auto 1rem' }} />
                <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#1C1917' }}>RSVP Submitted!</h2>
                <p style={{ color: '#4A4A4A', marginTop: '0.5rem', fontWeight: 600 }}>Your attendance response has been recorded.</p>
              </div>
            ) : (
              <>
                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                  <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#1C1917', marginBottom: '0.25rem' }}>RSVP Response</h2>
                  <p style={{ color: '#78716C', fontWeight: 600 }}>Please confirm your attendance below</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {events?.map((event) => {
                    const response = responses[event.id] || { status: 'PENDING', plusOneCount: 0 };
                    return (
                      <div
                        key={event.id}
                        style={{
                          background: '#FFFDF9',
                          padding: '1.25rem',
                          borderRadius: '16px',
                          border: '2.5px solid #1C1917',
                          boxShadow: '3px 3px 0px #1C1917',
                        }}
                      >
                        <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1C1917', marginBottom: '0.4rem' }}>{event.name}</h4>
                        {event.startTime && (
                          <p style={{ fontSize: '0.85rem', fontWeight: 700, color: '#78716C', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <Clock size={14} /> {new Date(event.startTime).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                          </p>
                        )}

                        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                          {['ATTENDING', 'DECLINED'].map((status) => {
                            const isSelected = response.status === status;
                            const isAttending = status === 'ATTENDING';
                            return (
                              <button
                                key={status}
                                type="button"
                                onClick={() => setResponses((prev) => ({ ...prev, [event.id]: { ...prev[event.id], status } }))}
                                style={{
                                  flex: 1,
                                  padding: '0.85rem',
                                  borderRadius: '12px',
                                  border: '2.5px solid #1C1917',
                                  background: isSelected ? (isAttending ? '#06D6A0' : '#FF6584') : '#FFFFFF',
                                  color: isSelected ? '#FFFFFF' : '#1C1917',
                                  boxShadow: isSelected ? '3px 3px 0px #1C1917' : '2px 2px 0px #1C1917',
                                  cursor: 'pointer',
                                  fontWeight: 700,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  gap: '6px',
                                  fontSize: '0.875rem',
                                }}
                              >
                                {isAttending ? <Check size={16} /> : <X size={16} />}
                                {isAttending ? 'Joyfully Accept' : 'Regretfully Decline'}
                              </button>
                            );
                          })}
                        </div>

                        {response.status === 'ATTENDING' && guest?.plusOneAllowed && (
                          <div style={{ marginTop: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#1C1917' }}>Plus One Count:</label>
                            <input
                              type="number"
                              min="0"
                              max="5"
                              value={response.plusOneCount || 0}
                              onChange={(e) =>
                                setResponses((prev) => ({
                                  ...prev,
                                  [event.id]: { ...prev[event.id], plusOneCount: parseInt(e.target.value) || 0 },
                                }))
                              }
                              style={{
                                width: '70px',
                                padding: '6px 10px',
                                textAlign: 'center',
                                background: '#FFFFFF',
                                border: '2px solid #1C1917',
                                color: '#1C1917',
                                borderRadius: '8px',
                                fontWeight: 700,
                                outline: 'none',
                              }}
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 700, fontSize: '0.85rem', color: '#1C1917' }}>Dietary Restrictions</label>
                      <input
                        type="text"
                        placeholder="Vegetarian, allergies, etc."
                        value={dietary}
                        onChange={(e) => setDietary(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '0.85rem',
                          background: '#FFFFFF',
                          border: '2.5px solid #1C1917',
                          color: '#1C1917',
                          borderRadius: '12px',
                          boxShadow: '3px 3px 0px #1C1917',
                          fontWeight: 600,
                          outline: 'none',
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 700, fontSize: '0.85rem', color: '#1C1917' }}>Notes for the Couple</label>
                      <textarea
                        placeholder="Best wishes for the happy couple..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        rows={3}
                        style={{
                          width: '100%',
                          padding: '0.85rem',
                          background: '#FFFFFF',
                          border: '2.5px solid #1C1917',
                          color: '#1C1917',
                          borderRadius: '12px',
                          boxShadow: '3px 3px 0px #1C1917',
                          fontWeight: 600,
                          outline: 'none',
                          resize: 'vertical',
                        }}
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleSubmit}
                    disabled={submitting}
                    className="btn btn-primary"
                    style={{
                      width: '100%',
                      padding: '0.95rem',
                      fontSize: '1rem',
                      justifyContent: 'center',
                      marginTop: '0.5rem',
                    }}
                  >
                    {submitting ? 'Submitting...' : 'Send RSVP Response'}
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
