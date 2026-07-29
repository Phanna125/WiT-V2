import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Plus, Edit2, Trash2, Clock, MapPin, X } from 'lucide-react';
import { useWeddingStore } from '../../store/useStore';
import InteractiveMapPicker from '../../components/InteractiveMapPicker';

export default function EventManager() {
  const { currentWedding, events, fetchEvents, createEvent, updateEvent, deleteEvent } = useWeddingStore();
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  useEffect(() => {
    if (currentWedding) fetchEvents(currentWedding.id);
  }, [currentWedding]);

  const handleSave = async (eventData) => {
    try {
      if (editingEvent) {
        await updateEvent(currentWedding.id, editingEvent.id, eventData);
      } else {
        await createEvent(currentWedding.id, eventData);
      }
      await fetchEvents(currentWedding.id);
      setShowForm(false);
      setEditingEvent(null);
    } catch (err) {
      alert(err.message || 'Failed to save event');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this event?')) await deleteEvent(currentWedding.id, id);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-xl)' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
          <span className="gradient-text">Event Schedule</span>
        </h2>
        <button className="btn btn-primary" onClick={() => { setEditingEvent(null); setShowForm(true); }}>
          <Plus size={16} /> Add Event
        </button>
      </div>

      <div style={{ display: 'grid', gap: 'var(--space-lg)' }}>
        {events.map((event, i) => (
          <motion.div key={event.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }} className="glass-card" style={{ padding: 'var(--space-xl)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-sm)' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: event.color || 'var(--color-brand-pink)' }} />
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.125rem' }}>{event.name}</h3>
                  <span className="badge badge-info">#{event.eventOrder || 0}</span>
                </div>
                {event.description && <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', marginBottom: 'var(--space-sm)' }}>{event.description}</p>}
                <div style={{ display: 'flex', gap: 'var(--space-lg)', fontSize: '0.8125rem', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
                  {event.startTime && <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} /> {new Date(event.startTime).toLocaleString()}</span>}
                  {event.location && <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={14} /> {event.location}</span>}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-xs)' }}>
                <button className="btn btn-ghost btn-sm" onClick={() => { setEditingEvent(event); setShowForm(true); }}><Edit2 size={16} /></button>
                <button className="btn btn-ghost btn-sm" style={{ color: 'var(--color-error)' }} onClick={() => handleDelete(event.id)}><Trash2 size={16} /></button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {events.length === 0 && (
        <div style={{ textAlign: 'center', padding: 'var(--space-3xl) 0', color: 'var(--text-muted)' }}>
          <Calendar size={48} style={{ opacity: 0.3, marginBottom: 'var(--space-md)' }} />
          <p>No events yet. Create your first event!</p>
        </div>
      )}

      <AnimatePresence>
        {showForm && (
          <EventFormModal
            event={editingEvent}
            currentWedding={currentWedding}
            onSave={handleSave}
            onClose={() => { setShowForm(false); setEditingEvent(null); }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function EventFormModal({ event, currentWedding, onSave, onClose }) {
  const formatForInput = (dateStr) => {
    if (!dateStr) return '';
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return dateStr.slice(0, 16);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const hours = String(d.getHours()).padStart(2, '0');
      const mins = String(d.getMinutes()).padStart(2, '0');
      return `${year}-${month}-${day}T${hours}:${mins}`;
    } catch (e) {
      return dateStr.slice(0, 16);
    }
  };

  const [form, setForm] = useState({
    name: event?.name || '',
    description: event?.description || '',
    location: event?.location || '',
    address: event?.address || '',
    startTime: formatForInput(event?.startTime),
    endTime: formatForInput(event?.endTime),
    eventOrder: event?.eventOrder || 0,
    latitude: event?.latitude || '',
    longitude: event?.longitude || '',
    icon: event?.icon || 'calendar',
    color: event?.color || '#D4A373',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...form, latitude: form.latitude ? parseFloat(form.latitude) : null, longitude: form.longitude ? parseFloat(form.longitude) : null });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, padding: 'var(--space-lg)' }}
      onClick={onClose}>
      <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
        className="glass-card" style={{ width: '100%', maxWidth: '600px', padding: 'var(--space-2xl)', background: 'var(--bg-secondary)', maxHeight: '90vh', overflowY: 'auto' }}
        onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-xl)' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>{event ? 'Edit Event' : 'Add Event'}</h2>
          <button className="btn btn-icon btn-ghost" onClick={onClose}><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group"><label className="form-label">Event Name *</label>
            <input className="form-input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Ceremony, Reception" /></div>
          <div className="form-group"><label className="form-label">Description</label>
            <textarea className="form-input" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
            <div className="form-group"><label className="form-label">Start Time</label>
              <input type="datetime-local" className="form-input" value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} /></div>
            <div className="form-group"><label className="form-label">End Time</label>
              <input type="datetime-local" className="form-input" value={form.endTime} onChange={(e) => setForm({ ...form, endTime: e.target.value })} /></div>
          </div>
          
          {/* Interactive Map & Choice Selector */}
          <InteractiveMapPicker
            currentWedding={currentWedding}
            locationName={form.location}
            address={form.address}
            latitude={form.latitude}
            longitude={form.longitude}
            onChange={(mapData) => {
              setForm({
                ...form,
                location: mapData.location,
                address: mapData.address,
                latitude: mapData.latitude,
                longitude: mapData.longitude,
              });
            }}
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 'var(--space-md)' }}>
            <div className="form-group"><label className="form-label">Latitude</label>
              <input className="form-input" type="number" step="any" value={form.latitude} onChange={(e) => setForm({ ...form, latitude: e.target.value })} /></div>
            <div className="form-group"><label className="form-label">Longitude</label>
              <input className="form-input" type="number" step="any" value={form.longitude} onChange={(e) => setForm({ ...form, longitude: e.target.value })} /></div>
            <div className="form-group"><label className="form-label">Event Order</label>
              <input className="form-input" type="number" value={form.eventOrder} onChange={(e) => setForm({ ...form, eventOrder: parseInt(e.target.value) || 0 })} /></div>
          </div>
          <div className="form-group"><label className="form-label">Color</label>
            <input type="color" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} style={{ width: '50px', height: '36px', border: 'none', cursor: 'pointer' }} /></div>
          <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'flex-end' }}>
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">{event ? 'Update' : 'Create Event'}</button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
