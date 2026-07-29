import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Settings, Save, Check, Heart } from 'lucide-react';
import { useWeddingStore } from '../../store/useStore';
import api from '../../services/api';

export default function WeddingSettings() {
  const { currentWedding, fetchWedding } = useWeddingStore();
  const [form, setForm] = useState({
    title: '',
    groomName: '',
    brideName: '',
    weddingDate: '',
    venue: '',
    description: '',
    budgetCap: '',
    coverImageUrl: '',
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (currentWedding) {
      setForm({
        title: currentWedding.title || '',
        groomName: currentWedding.groomName || '',
        brideName: currentWedding.brideName || '',
        weddingDate: currentWedding.weddingDate ? currentWedding.weddingDate.slice(0, 10) : '',
        venue: currentWedding.venue || '',
        description: currentWedding.description || '',
        budgetCap: currentWedding.budgetCap || '',
        coverImageUrl: currentWedding.coverImageUrl || '',
      });
    }
  }, [currentWedding]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!currentWedding) return;
    setSaving(true);
    try {
      await api.updateWedding(currentWedding.id, {
        ...form,
        budgetCap: parseFloat(form.budgetCap) || 0,
      });
      await fetchWedding(currentWedding.id);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      alert(err.message || 'Failed to update wedding information');
    } finally {
      setSaving(false);
    }
  };

  if (!currentWedding) return null;

  return (
    <div>
      <motion.h2 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: 'var(--space-xl)', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Settings size={22} color="var(--accent)" />
        <span className="gradient-text">Wedding Settings</span>
      </motion.h2>

      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
        className="glass-card" style={{ padding: 'var(--space-2xl)', maxWidth: '720px' }}>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Wedding Title *</label>
            <input className="form-input" required value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Sokha & Chanthou Wedding" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
            <div className="form-group">
              <label className="form-label">Groom Name</label>
              <input className="form-input" value={form.groomName}
                onChange={(e) => setForm({ ...form, groomName: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Bride Name</label>
              <input className="form-input" value={form.brideName}
                onChange={(e) => setForm({ ...form, brideName: e.target.value })} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
            <div className="form-group">
              <label className="form-label">Wedding Date</label>
              <input className="form-input" type="date" value={form.weddingDate}
                onChange={(e) => setForm({ ...form, weddingDate: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Budget Cap ($)</label>
              <input className="form-input" type="number" step="0.01" value={form.budgetCap}
                onChange={(e) => setForm({ ...form, budgetCap: e.target.value })} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Venue</label>
            <input className="form-input" value={form.venue}
              onChange={(e) => setForm({ ...form, venue: e.target.value })}
              placeholder="e.g. Sokha Hotel, Phnom Penh" />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="form-input" rows={3} value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="A brief description of your wedding..." />
          </div>

          <div className="form-group">
            <label className="form-label">Cover Image URL</label>
            <input className="form-input" value={form.coverImageUrl}
              onChange={(e) => setForm({ ...form, coverImageUrl: e.target.value })}
              placeholder="https://..." />
          </div>

          <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'flex-end', marginTop: 'var(--space-lg)' }}>
            {saved && (
              <motion.span initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-success)', fontWeight: 600, fontSize: '0.9rem' }}>
                <Check size={18} /> Changes saved successfully
              </motion.span>
            )}
            <button type="submit" className="btn btn-primary" disabled={saving}
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Save size={16} /> {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
