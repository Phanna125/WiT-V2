import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, Plus, Trash2, X, GripVertical, Users } from 'lucide-react';
import { useWeddingStore } from '../../store/useStore';

const SHAPES = ['ROUND', 'RECTANGLE', 'SQUARE'];

export default function SeatingChart() {
  const { currentWedding, seatingTables, guests, fetchSeatingTables, fetchGuests, createSeatingTable, updateSeatingTable, deleteSeatingTable, updateGuest } = useWeddingStore();
  const [showForm, setShowForm] = useState(false);
  const [dragging, setDragging] = useState(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (currentWedding) {
      fetchSeatingTables(currentWedding.id);
      fetchGuests(currentWedding.id);
    }
  }, [currentWedding]);

  const handleAddTable = async (tableData) => {
    try {
      await createSeatingTable(currentWedding.id, tableData);
      await fetchSeatingTables(currentWedding.id);
      setShowForm(false);
    } catch (err) {
      alert(err.message || 'Failed to create table');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this table?')) await deleteSeatingTable(currentWedding.id, id);
  };

  const handleDragStart = (e, table) => {
    setDragging(table.id);
  };

  const handleDrag = (e, table, info) => {
    // Update position on drag end
  };

  const handleDragEnd = async (e, table, info) => {
    setDragging(null);
    const newX = (table.positionX || 0) + info.offset.x;
    const newY = (table.positionY || 0) + info.offset.y;
    await updateSeatingTable(currentWedding.id, table.id, { ...table, positionX: newX, positionY: newY });
  };

  const getGuestsAtTable = (tableName) => {
    return guests.filter((g) => g.tableNumber === tableName);
  };

  const unassignedGuests = guests.filter(g => !g.tableNumber);

  const handleGuestDragStart = (e, guestId) => {
    e.dataTransfer.setData('guestId', guestId);
  };

  const handleTableDrop = async (e, tableName) => {
    e.preventDefault();
    const guestId = e.dataTransfer.getData('guestId');
    if (guestId) {
      const guest = guests.find(g => g.id === parseInt(guestId));
      if (guest && guest.tableNumber !== tableName) {
        await updateGuest(currentWedding.id, guest.id, { ...guest, tableNumber: tableName });
      }
    }
  };

  const renderChairs = (table, tableGuests) => {
    const chairs = [];
    const capacity = table.capacity;
    const isRound = table.shape === 'ROUND';
    
    for (let i = 0; i < capacity; i++) {
      const isOccupied = i < tableGuests.length;
      let style = {};
      
      if (isRound) {
        const angle = (i / capacity) * 2 * Math.PI - Math.PI / 2;
        const radius = 68; // 60 is table radius, +8 for gap
        style = {
          position: 'absolute',
          top: `calc(50% + ${Math.sin(angle) * radius}px - 8px)`,
          left: `calc(50% + ${Math.cos(angle) * radius}px - 8px)`,
        };
      } else {
        const w = 160, h = 120;
        const p = 2*w + 2*h;
        const dist = (i / capacity) * p;
        if (dist < w) { style = { top: '-16px', left: `${dist}px` }; }
        else if (dist < w + h) { style = { right: '-16px', top: `${dist - w}px` }; }
        else if (dist < 2*w + h) { style = { bottom: '-16px', right: `${dist - (w + h)}px` }; }
        else { style = { left: '-16px', bottom: `${dist - (2*w + h)}px` }; }
      }

      chairs.push(
        <div key={i} title={isOccupied ? tableGuests[i].fullName : 'Empty Seat'} style={{
          ...style,
          width: '16px', height: '16px',
          borderRadius: '50%',
          background: isOccupied ? 'var(--accent)' : 'var(--bg-secondary)',
          border: `2px solid ${isOccupied ? 'var(--accent)' : 'var(--border-color)'}`,
          boxShadow: 'var(--shadow-sm)',
          transition: 'all 0.2s',
        }} />
      );
    }
    return chairs;
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-xl)', flexWrap: 'wrap', gap: 'var(--space-md)' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}><span className="gradient-text">Seating Chart</span></h2>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}><Plus size={16} /> Add Table</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: 'var(--space-lg)', marginBottom: 'var(--space-xl)' }}>
        {/* Unassigned Guests Sidebar */}
        <div className="glass-card" style={{ padding: 'var(--space-md)', maxHeight: '600px', overflowY: 'auto' }}>
          <h3 style={{ fontSize: '1rem', marginBottom: 'var(--space-md)', fontWeight: 600 }}>Unassigned Guests</h3>
          {unassignedGuests.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>All guests are seated!</p>
          ) : (
            unassignedGuests.map(g => (
              <div key={g.id} draggable onDragStart={(e) => handleGuestDragStart(e, g.id)}
                style={{
                  padding: 'var(--space-sm) var(--space-md)', background: 'var(--bg-card)', 
                  marginBottom: '8px', borderRadius: 'var(--radius-sm)', cursor: 'grab', 
                  fontSize: '0.875rem', border: '1px solid var(--border-color)',
                  display: 'flex', alignItems: 'center'
                }}>
                <GripVertical size={14} style={{ marginRight: '8px', opacity: 0.3 }} />
                {g.fullName}
              </div>
            ))
          )}
        </div>

        {/* Drag-and-drop canvas */}
        <div ref={canvasRef} style={{
          position: 'relative', minHeight: '600px', background: 'var(--bg-secondary)',
          borderRadius: 'var(--radius-lg)', border: '2px dashed var(--border-color)',
          overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            color: 'var(--text-muted)', fontSize: '0.875rem', opacity: seatingTables.length > 0 ? 0 : 0.5 }}>
            Drag tables here, then drag guests onto tables
          </div>

          {seatingTables.map((table) => {
            const tableGuests = getGuestsAtTable(table.tableName);
            const isRound = table.shape === 'ROUND';

            return (
              <motion.div
                key={table.id}
                drag
                dragMomentum={false}
                onDragStart={(e) => handleDragStart(e, table)}
                onDragEnd={(e, info) => handleDragEnd(e, table, info)}
                initial={{ x: table.positionX || 50, y: table.positionY || 50 }}
                style={{
                  position: 'absolute', cursor: 'grab',
                  width: table.shape === 'RECTANGLE' ? '160px' : '120px',
                  textAlign: 'center',
                }}
                whileDrag={{ scale: 1.05, cursor: 'grabbing', zIndex: 10 }}
              >
                <div 
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => handleTableDrop(e, table.tableName)}
                  style={{
                    width: table.shape === 'RECTANGLE' ? '160px' : '120px',
                    height: '120px',
                    borderRadius: isRound ? '50%' : 'var(--radius-lg)',
                    background: 'var(--bg-card)',
                    border: `2px solid ${dragging === table.id ? 'var(--accent)' : 'var(--border-color)'}`,
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    transition: 'border-color var(--transition-fast)',
                    boxShadow: dragging === table.id ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
                    position: 'relative' // For chair positioning
                  }}>
                  <p style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--text-primary)' }}>{table.tableName}</p>
                  <p style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>
                    {tableGuests.length}/{table.capacity}
                  </p>
                  
                  {/* Chairs */}
                  {renderChairs(table, tableGuests)}
                </div>

                {/* Delete button */}
                <button onClick={() => handleDelete(table.id)}
                  style={{
                    position: 'absolute', top: '-16px', right: '-16px',
                    width: '24px', height: '24px', borderRadius: '50%',
                    background: 'var(--color-error)', color: 'white',
                    border: 'none', cursor: 'pointer', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', fontSize: '12px',
                    zIndex: 20
                  }}>
                  <X size={12} />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Table List */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 'var(--space-md)' }}>
        {seatingTables.map((table) => {
          const tableGuests = getGuestsAtTable(table.tableName);
          return (
            <div key={table.id} className="glass-card" style={{ padding: 'var(--space-lg)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-sm)' }}>
                <h4 style={{ fontWeight: 600 }}>{table.tableName}</h4>
                <span className="badge badge-info">{table.shape}</span>
              </div>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginBottom: 'var(--space-sm)' }}>
                <Users size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
                {tableGuests.length} / {table.capacity} seats filled
              </p>
              <div className="progress-bar" style={{ height: '4px' }}>
                <div className="progress-fill" style={{ width: `${(tableGuests.length / table.capacity) * 100}%` }} />
              </div>
              {tableGuests.length > 0 && (
                <div style={{ marginTop: 'var(--space-sm)' }}>
                  {tableGuests.map((g) => (
                    <span key={g.id} style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block' }}>{g.fullName}</span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {seatingTables.length === 0 && (
        <div style={{ textAlign: 'center', padding: 'var(--space-3xl) 0', color: 'var(--text-muted)' }}>
          <LayoutGrid size={48} style={{ opacity: 0.3, marginBottom: 'var(--space-md)' }} />
          <p>No tables yet. Create your first table!</p>
        </div>
      )}

      <AnimatePresence>
        {showForm && <TableFormModal onSave={handleAddTable} onClose={() => setShowForm(false)} />}
      </AnimatePresence>
    </div>
  );
}

function TableFormModal({ onSave, onClose }) {
  const [form, setForm] = useState({ tableName: '', capacity: 10, shape: 'ROUND' });
  const handleSubmit = (e) => { e.preventDefault(); onSave(form); };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, padding: 'var(--space-lg)' }}
      onClick={onClose}>
      <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }}
        className="glass-card" style={{ width: '100%', maxWidth: '400px', padding: 'var(--space-2xl)', background: 'var(--bg-secondary)' }}
        onClick={(e) => e.stopPropagation()}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: 'var(--space-xl)' }}>Add Table</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group"><label className="form-label">Table Name</label>
            <input className="form-input" required placeholder="Table 1, VIP Table..." value={form.tableName}
              onChange={(e) => setForm({ ...form, tableName: e.target.value })} /></div>
          <div className="form-group"><label className="form-label">Capacity</label>
            <input className="form-input" type="number" min="1" max="50" value={form.capacity}
              onChange={(e) => setForm({ ...form, capacity: parseInt(e.target.value) || 10 })} /></div>
          <div className="form-group"><label className="form-label">Shape</label>
            <select className="form-input" value={form.shape} onChange={(e) => setForm({ ...form, shape: e.target.value })}>
              {SHAPES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select></div>
          <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'flex-end' }}>
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Add Table</button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
