import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Users, Sparkles, CheckCircle2 } from 'lucide-react';

export default function SeatingFinderOverlay({ guest, tables = [], wedding }) {
  const [searchTerm, setSearchTerm] = useState(guest?.fullName || '');

  // Find table where guest is seated
  const assignedTable = tables.find((t) =>
    t.seats?.some((s) => s.guestId === guest?.id || s.guestName?.toLowerCase() === searchTerm.toLowerCase())
  );

  return (
    <section
      style={{
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 1.5rem',
        position: 'relative',
        zIndex: 10,
        fontFamily: "'Fredoka', 'Outfit', sans-serif",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{
          width: '100%',
          maxWidth: '640px',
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
            background: '#4ECDC4',
            border: '3px solid #1C1917',
            boxShadow: '4px 4px 0px #1C1917',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.25rem',
          }}
        >
          <Search size={28} color="#1C1917" />
        </div>

        <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#1C1917', marginBottom: '0.4rem' }}>
          Find Your Seat
        </h2>
        <p style={{ color: '#78716C', fontWeight: 700, fontSize: '0.95rem', marginBottom: '2rem' }}>
          Locate your table & seating position
        </p>

        {/* Guest Search Input */}
        <div style={{ position: 'relative', marginBottom: '2rem', maxWidth: '420px', margin: '0 auto 2rem' }}>
          <input
            type="text"
            placeholder="Type your full name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '0.9rem 1.25rem 0.9rem 2.8rem',
              background: '#FFFDF9',
              border: '2.5px solid #1C1917',
              borderRadius: '16px',
              boxShadow: '3px 3px 0px #1C1917',
              fontSize: '1rem',
              fontWeight: 700,
              color: '#1C1917',
              outline: 'none',
            }}
          />
          <Search size={20} color="#78716C" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
        </div>

        {/* Seating Result Badge */}
        {assignedTable ? (
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            style={{
              background: 'linear-gradient(135deg, #FFEBF0 0%, #FFF0F5 100%)',
              border: '3px solid #1C1917',
              boxShadow: '4px 4px 0px #1C1917',
              borderRadius: '20px',
              padding: '2rem 1.5rem',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: '#FFD166',
                border: '2px solid #1C1917',
                borderRadius: '9999px',
                padding: '4px 14px',
                fontSize: '0.8rem',
                fontWeight: 800,
                marginBottom: '1rem',
              }}
            >
              <Sparkles size={14} /> Seating Confirmed
            </div>

            <h3 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#FF5376', marginBottom: '0.25rem' }}>
              {assignedTable.tableName || `Table ${assignedTable.tableNumber || 1}`}
            </h3>

            <p style={{ color: '#4A4A4A', fontWeight: 700, fontSize: '1.05rem', marginBottom: '1.5rem' }}>
              {guest?.fullName ? `${guest.fullName}, your table is ready!` : 'Your assigned seating'}
            </p>

            {/* Table Mates List */}
            {assignedTable.seats && assignedTable.seats.length > 0 && (
              <div style={{ background: '#FFFFFF', border: '2px solid #1C1917', borderRadius: '14px', padding: '1rem', textAlign: 'left' }}>
                <p style={{ fontSize: '0.85rem', fontWeight: 800, color: '#78716C', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Users size={16} /> Guests Seated With You:
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {assignedTable.seats.map((seat, i) => (
                    <span
                      key={i}
                      style={{
                        background: '#FFFDF9',
                        border: '1.5px solid #1C1917',
                        borderRadius: '8px',
                        padding: '4px 10px',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        color: '#1C1917',
                      }}
                    >
                      {seat.guestName || `Guest ${i + 1}`}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        ) : (
          <div style={{ background: '#FFFDF9', border: '2.5px solid #1C1917', borderRadius: '16px', padding: '2rem 1.5rem', boxShadow: '3px 3px 0px #1C1917' }}>
            <p style={{ fontWeight: 800, fontSize: '1.1rem', color: '#1C1917', marginBottom: '0.5rem' }}>
              Table Assignment Reserved
            </p>
            <p style={{ color: '#78716C', fontSize: '0.9rem', fontWeight: 600 }}>
              Please check with the welcome usher desk upon arrival for your seat number.
            </p>
          </div>
        )}
      </motion.div>
    </section>
  );
}
