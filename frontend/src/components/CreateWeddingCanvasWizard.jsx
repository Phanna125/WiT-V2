import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, Sparkles, MapPin, Calendar, DollarSign, Layers, Crown, Flower2,
  Trees, PartyPopper, Palette, Landmark, Tent, ChevronRight, ChevronLeft, Check, X, Compass, Zap
} from 'lucide-react';
import InteractiveMapPicker from './InteractiveMapPicker';

const THEMES = [
  { id: 'khmer-royal', name: 'Khmer Royal Heritage', icon: Crown, color: '#FFD166', bg: '#FFF8E7', desc: 'Gold accents, traditional ceremonial elegance.' },
  { id: 'pastel-romance', name: 'Pastel Romantic Blossom', icon: Flower2, color: '#FF6584', bg: '#FFF0F5', desc: 'Soft blush pinks, romantic floral touch.' },
  { id: 'modern-luxury', name: 'Modern Editorial Luxury', icon: Sparkles, color: '#1E1E24', bg: '#FAFAF8', desc: 'Minimalist charcoal, clean high-fashion typography.' },
  { id: 'outdoor-garden', name: 'Tropical Outdoor Garden', icon: Trees, color: '#06D6A0', bg: '#F0FFF8', desc: 'Fresh sage green, open-air garden vibes.' },
];

const CEREMONY_PACKAGES = [
  {
    id: 'khmer-traditional',
    title: 'Khmer Traditional 4-Ceremony Package',
    badge: 'Popular',
    icon: Crown,
    events: [
      'Hai Goan Gomloh (Hair Cutting)',
      'Monk Blessing Ceremony',
      'Gaat Sah (Knot-Tying Ceremony)',
      'Grand Evening Reception & Dinner'
    ]
  },
  {
    id: 'modern-grand',
    title: 'Modern Grand Celebration Package',
    badge: 'Modern',
    icon: PartyPopper,
    events: [
      'Welcome Cocktail Hour',
      'Wedding Vows Exchange',
      'Grand Dinner Gala',
      'After-Party & DJ Night'
    ]
  },
  {
    id: 'custom',
    title: 'Custom Event Setup',
    badge: 'Flexible',
    icon: Palette,
    events: ['Build custom events schedule step by step later']
  }
];

const FLOORPLAN_TEMPLATES = [
  { id: 'grand-ballroom', name: 'Grand Ballroom Layout', icon: Landmark, desc: 'Front main stage, central dance floor, surrounding round tables.' },
  { id: 'traditional-u', name: 'Traditional U-Shape Stage', icon: Tent, desc: 'U-shaped elder blessing tables around central stage.' },
  { id: 'outdoor-marquee', name: 'Outdoor Garden Pavilion', icon: Trees, desc: 'Cocktail bar lounge, photo booth arch, open-air seating.' },
];

export default function CreateWeddingCanvasWizard({ onClose, onCreate }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    title: 'Sokha & Chanthou Wedding',
    groomName: 'Sokha',
    brideName: 'Chanthou',
    weddingDate: '2027-02-14',
    venue: 'Sofitel Phnom Penh Phokeethra',
    address: '26 Old August Site, Sothearos Blvd, Phnom Penh',
    latitude: 11.5564,
    longitude: 104.9282,
    budgetCap: 25000,
    theme: 'khmer-royal',
    ceremonyPackage: 'khmer-traditional',
    floorplanTemplate: 'grand-ballroom',
  });

  const nextStep = () => setStep((s) => Math.min(s + 1, 4));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreate({
      ...form,
      budgetCap: form.budgetCap ? parseFloat(form.budgetCap) : 0,
      latitude: form.latitude ? parseFloat(form.latitude) : 11.5564,
      longitude: form.longitude ? parseFloat(form.longitude) : 104.9282,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(24, 24, 36, 0.75)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 250,
        padding: 'var(--space-lg)',
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.92, y: 20 }}
        style={{
          width: '100%',
          maxWidth: '750px',
          background: '#FFFDF9',
          border: '4px solid #1E1E24',
          borderRadius: '24px',
          boxShadow: '8px 8px 0px #1E1E24',
          padding: 'var(--space-2xl)',
          maxHeight: '90vh',
          overflowY: 'auto',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            border: '2.5px solid #1E1E24',
            background: '#FF6584',
            color: '#FFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '2px 2px 0px #1E1E24',
          }}
        >
          <X size={20} />
        </button>

        {/* Wizard Header & Step Indicator */}
        <div style={{ marginBottom: 'var(--space-xl)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
            <Palette size={28} color="#FF6584" />
            <h2 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: '1.85rem', fontWeight: 700, color: '#1E1E24' }}>
              Interactive Wedding Plan Canvas Setup
            </h2>
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            Step {step} of 4 — Design your wedding blueprint, locations, ceremonies & budget.
          </p>

          {/* Progress Bar Steps */}
          <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: '10px',
                  borderRadius: '9999px',
                  border: '2px solid #1E1E24',
                  background: i <= step ? (i === step ? '#FF6584' : '#FFD166') : '#F4F4F6',
                  transition: 'all 0.3s ease',
                }}
              />
            ))}
          </div>
        </div>

        {/* Step 1: Couple & Theme */}
        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
            <h3 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: '1.25rem', marginBottom: 'var(--space-md)', color: '#1E1E24', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Heart size={20} color="#FF6584" /> 1. Couple Details & Aesthetic Theme
            </h3>

            <div className="form-group">
              <label className="form-label">Wedding Title *</label>
              <input
                className="form-input"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Sokha & Chanthou Wedding"
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
              <div className="form-group">
                <label className="form-label">Groom's Name</label>
                <input
                  className="form-input"
                  value={form.groomName}
                  onChange={(e) => setForm({ ...form, groomName: e.target.value })}
                  placeholder="Groom"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Bride's Name</label>
                <input
                  className="form-input"
                  value={form.brideName}
                  onChange={(e) => setForm({ ...form, brideName: e.target.value })}
                  placeholder="Bride"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Wedding Date</label>
              <input
                type="date"
                className="form-input"
                value={form.weddingDate}
                onChange={(e) => setForm({ ...form, weddingDate: e.target.value })}
              />
            </div>

            <label className="form-label" style={{ marginBottom: '8px', display: 'block' }}>
              Select Wedding Theme Style:
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
              {THEMES.map((th) => {
                const IconComponent = th.icon;
                return (
                  <div
                    key={th.id}
                    onClick={() => setForm({ ...form, theme: th.id })}
                    style={{
                      padding: '12px 14px',
                      borderRadius: '16px',
                      border: form.theme === th.id ? '3px solid #1E1E24' : '2px solid #1E1E24',
                      background: th.bg,
                      cursor: 'pointer',
                      boxShadow: form.theme === th.id ? '4px 4px 0px #1E1E24' : '2px 2px 0px #1E1E24',
                      transform: form.theme === th.id ? 'translate(-2px, -2px)' : 'none',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <IconComponent size={18} color={th.color} />
                      <strong style={{ fontSize: '0.9rem', color: '#1E1E24' }}>{th.name}</strong>
                    </div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{th.desc}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Step 2: Interactive Location & Venue Map */}
        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
            <h3 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: '1.25rem', marginBottom: 'var(--space-md)', color: '#1E1E24', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={20} color="#FF6584" /> 2. Main Venue & Party Location Pinning
            </h3>

            <div className="form-group">
              <label className="form-label">Venue Name *</label>
              <input
                className="form-input"
                required
                value={form.venue}
                onChange={(e) => setForm({ ...form, venue: e.target.value })}
                placeholder="e.g. Sofitel Phnom Penh Phokeethra"
              />
            </div>

            <InteractiveMapPicker
              currentWedding={null}
              locationName={form.venue}
              address={form.address}
              latitude={form.latitude}
              longitude={form.longitude}
              onChange={(m) => {
                setForm({
                  ...form,
                  venue: m.location,
                  address: m.address,
                  latitude: m.latitude,
                  longitude: m.longitude,
                });
              }}
            />
          </motion.div>
        )}

        {/* Step 3: Ceremony Schedule Packages */}
        {step === 3 && (
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
            <h3 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: '1.25rem', marginBottom: 'var(--space-md)', color: '#1E1E24', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Calendar size={20} color="#FF6584" /> 3. Ceremony Schedule & Event Package
            </h3>

            <div style={{ display: 'grid', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
              {CEREMONY_PACKAGES.map((pkg) => {
                const PkgIcon = pkg.icon;
                return (
                  <div
                    key={pkg.id}
                    onClick={() => setForm({ ...form, ceremonyPackage: pkg.id })}
                    style={{
                      padding: '16px',
                      borderRadius: '18px',
                      border: form.ceremonyPackage === pkg.id ? '3.5px solid #1E1E24' : '2.5px solid #1E1E24',
                      background: form.ceremonyPackage === pkg.id ? '#FFF8E7' : '#FFFFFF',
                      boxShadow: form.ceremonyPackage === pkg.id ? '5px 5px 0px #1E1E24' : '3px 3px 0px #1E1E24',
                      cursor: 'pointer',
                      transform: form.ceremonyPackage === pkg.id ? 'translate(-2px, -2px)' : 'none',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <PkgIcon size={20} color="#1E1E24" />
                        <strong style={{ fontSize: '1rem', color: '#1E1E24' }}>{pkg.title}</strong>
                      </div>
                      <span className="badge badge-info">{pkg.badge}</span>
                    </div>

                    <ul style={{ paddingLeft: '24px', margin: 0, fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                      {pkg.events.map((ev, i) => (
                        <li key={i}>{ev}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Step 4: Smart Budget Allocator & Floorplan Template */}
        {step === 4 && (
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
            <h3 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: '1.25rem', marginBottom: 'var(--space-md)', color: '#1E1E24', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <DollarSign size={20} color="#FF6584" /> 4. Budget Cap & Initial Floorplan Layout Template
            </h3>

            <div className="form-group">
              <label className="form-label">Total Estimated Budget Cap ($)</label>
              <input
                type="number"
                className="form-input"
                value={form.budgetCap}
                onChange={(e) => setForm({ ...form, budgetCap: e.target.value })}
                placeholder="25000"
              />
            </div>

            <label className="form-label" style={{ marginBottom: '8px', display: 'block' }}>
              Select Initial Visual Floorplan Canvas Template:
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 'var(--space-sm)', marginBottom: 'var(--space-xl)' }}>
              {FLOORPLAN_TEMPLATES.map((fl) => {
                const FlIcon = fl.icon;
                return (
                  <div
                    key={fl.id}
                    onClick={() => setForm({ ...form, floorplanTemplate: fl.id })}
                    style={{
                      padding: '12px',
                      borderRadius: '16px',
                      border: form.floorplanTemplate === fl.id ? '3px solid #1E1E24' : '2px solid #1E1E24',
                      background: form.floorplanTemplate === fl.id ? '#FFD166' : '#FFFFFF',
                      cursor: 'pointer',
                      boxShadow: form.floorplanTemplate === fl.id ? '4px 4px 0px #1E1E24' : '2px 2px 0px #1E1E24',
                      textAlign: 'center',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '4px' }}>
                      <FlIcon size={24} color="#1E1E24" />
                    </div>
                    <strong style={{ fontSize: '0.85rem', color: '#1E1E24', display: 'block' }}>{fl.name}</strong>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px' }}>{fl.desc}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Wizard Footer Controls */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'var(--space-xl)', borderTop: '2px solid #1E1E24', paddingTop: 'var(--space-md)' }}>
          {step > 1 ? (
            <button type="button" className="btn btn-secondary" onClick={prevStep}>
              <ChevronLeft size={16} /> Back
            </button>
          ) : (
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
          )}

          {step < 4 ? (
            <button type="button" className="btn btn-primary" onClick={nextStep}>
              Next Step <ChevronRight size={16} />
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={handleSubmit} style={{ background: '#06D6A0', color: '#1E1E24' }}>
              <Zap size={16} /> Launch Full Wedding Plan Canvas
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
