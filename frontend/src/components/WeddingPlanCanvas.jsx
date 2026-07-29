import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Grid, Plus, Trash2, RotateCw, Move, Layers, MapPin,
  Check, Save, Compass, Users, ZoomIn, ZoomOut, Maximize2,
  Crown, Utensils, GlassWater, Music, Headphones, Camera, Wine, DoorOpen, Sofa, Zap, Copy, Edit3, Sliders, Type, Printer
} from 'lucide-react';
import { useWeddingStore } from '../store/useStore';
import InteractiveMapPicker from './InteractiveMapPicker';

const ELEMENT_TYPES = [
  { type: 'stage', name: 'Main Stage / Mandap', icon: Crown, width: 240, height: 100, color: '#FFD166' },
  { type: 'table-round', name: 'Banquet Round Table', icon: Utensils, width: 100, height: 100, color: '#4ECDC4' },
  { type: 'vip-table', name: 'VIP Head Table', icon: GlassWater, width: 220, height: 70, color: '#FF6584' },
  { type: 'dance-floor', name: 'Dance Floor Zone', icon: Music, width: 200, height: 140, color: '#9D4EDD' },
  { type: 'dj-booth', name: 'DJ & Sound Station', icon: Headphones, width: 120, height: 70, color: '#3A86EF' },
  { type: 'photo-booth', name: 'Photo Booth Backdrop', icon: Camera, width: 130, height: 80, color: '#FF9F1C' },
  { type: 'bar', name: 'Cocktail Bar Counter', icon: Wine, width: 140, height: 60, color: '#06D6A0' },
  { type: 'entrance', name: 'Welcome Arch', icon: DoorOpen, width: 160, height: 50, color: '#FF70A6' },
  { type: 'lounge', name: 'VIP Lounge Area', icon: Sofa, width: 150, height: 90, color: '#C77DFF' },
];

const COLOR_SWATCHES = ['#FFD166', '#FF6584', '#4ECDC4', '#9D4EDD', '#06D6A0', '#3A86EF', '#FF9F1C', '#FF70A6'];

const PRESETS = [
  {
    name: 'Khmer Traditional Ceremony',
    elements: [
      { id: 1, type: 'stage', label: 'Main Blessing Stage', x: 240, y: 20, rotation: 0, width: 240, height: 100, color: '#FFD166' },
      { id: 2, type: 'table-round', label: 'Elders Table A', x: 60, y: 160, rotation: 0, width: 100, height: 100, color: '#4ECDC4' },
      { id: 3, type: 'table-round', label: 'Elders Table B', x: 560, y: 160, rotation: 0, width: 100, height: 100, color: '#4ECDC4' },
      { id: 4, type: 'entrance', label: 'Jol Rong Arch', x: 280, y: 380, rotation: 0, width: 160, height: 50, color: '#FF70A6' },
      { id: 5, type: 'photo-booth', label: 'Khmer Backdrop', x: 60, y: 340, rotation: 0, width: 130, height: 80, color: '#FF9F1C' },
    ]
  },
  {
    name: 'Grand Ballroom Royal Reception',
    elements: [
      { id: 1, type: 'stage', label: 'Bridal Stage', x: 240, y: 20, rotation: 0, width: 240, height: 90, color: '#FFD166' },
      { id: 2, type: 'dance-floor', label: 'Main Dance Floor', x: 260, y: 140, rotation: 0, width: 200, height: 130, color: '#9D4EDD' },
      { id: 3, type: 'vip-table', label: 'Bride & Groom VIP Table', x: 250, y: 300, rotation: 0, width: 220, height: 60, color: '#FF6584' },
      { id: 4, type: 'bar', label: 'Champagne Bar', x: 40, y: 160, rotation: 0, width: 140, height: 60, color: '#06D6A0' },
      { id: 5, type: 'dj-booth', label: 'DJ Stage', x: 540, y: 160, rotation: 0, width: 120, height: 70, color: '#3A86EF' },
    ]
  }
];

export default function WeddingPlanCanvas() {
  const { currentWedding } = useWeddingStore();
  const [elements, setElements] = useState(PRESETS[0].elements);
  const [selectedId, setSelectedId] = useState(null);
  const [editingInlineId, setEditingInlineId] = useState(null);
  const [activeTab, setActiveTab] = useState('canvas'); // 'canvas' | 'location-map'
  const [saveNotification, setSaveNotification] = useState(false);

  // Canvas Controls & Pointer Drag State
  const [snapToGrid, setSnapToGrid] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [draggingId, setDraggingId] = useState(null);
  const [hasDragged, setHasDragged] = useState(false);
  const [dragStartPos, setDragStartPos] = useState({ mouseX: 0, mouseY: 0, elemX: 0, elemY: 0 });

  const canvasRef = useRef(null);

  // Pointer Down: Start Drag Tracking
  const handlePointerDown = (e, id) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'BUTTON') return;

    e.stopPropagation();
    setDraggingId(id);
    setHasDragged(false);

    const elem = elements.find((el) => el.id === id);
    if (!elem) return;

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (err) {}

    setDragStartPos({
      mouseX: e.clientX,
      mouseY: e.clientY,
      elemX: elem.x,
      elemY: elem.y,
    });
  };

  // Pointer Move: Dragging Element
  const handlePointerMove = (e) => {
    if (!draggingId) return;

    const deltaX = (e.clientX - dragStartPos.mouseX) / zoomLevel;
    const deltaY = (e.clientY - dragStartPos.mouseY) / zoomLevel;

    if (Math.abs(deltaX) > 3 || Math.abs(deltaY) > 3) {
      setHasDragged(true);
    }

    let rawX = dragStartPos.elemX + deltaX;
    let rawY = dragStartPos.elemY + deltaY;

    if (snapToGrid) {
      rawX = Math.round(rawX / 20) * 20;
      rawY = Math.round(rawY / 20) * 20;
    }

    const clampedX = Math.max(0, Math.min(rawX, 720));
    const clampedY = Math.max(0, Math.min(rawY, 440));

    setElements((prev) =>
      prev.map((el) => (el.id === draggingId ? { ...el, x: clampedX, y: clampedY } : el))
    );
  };

  // Pointer Up: End Dragging
  const handlePointerUp = (e) => {
    if (draggingId) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch (err) {}
      setDraggingId(null);
    }
  };

  // Element Click Handler: Toggle Selection (1st click opens, 2nd click closes)
  const handleElementClick = (e, id) => {
    e.stopPropagation();
    if (hasDragged) return; // Keep selected if just dragged

    // 1st Click: Opens/Selects | 2nd Click: Closes/Deselects
    setSelectedId((prev) => (prev === id ? null : id));
  };

  const addElement = (elemType) => {
    const found = ELEMENT_TYPES.find((e) => e.type === elemType);
    if (!found) return;
    const newElem = {
      id: Date.now(),
      type: found.type,
      label: found.name,
      x: snapToGrid ? 160 : 140 + Math.random() * 80,
      y: snapToGrid ? 140 : 120 + Math.random() * 80,
      rotation: 0,
      width: found.width,
      height: found.height,
      color: found.color,
    };
    setElements([...elements, newElem]);
    setSelectedId(newElem.id);
  };

  const updateElement = (id, updates) => {
    setElements((prev) => prev.map((el) => (el.id === id ? { ...el, ...updates } : el)));
  };

  const duplicateElement = (id) => {
    const item = elements.find((el) => el.id === id);
    if (!item) return;
    const dup = {
      ...item,
      id: Date.now(),
      x: Math.min(item.x + 30, 680),
      y: Math.min(item.y + 30, 400),
      label: `${item.label} (Copy)`,
    };
    setElements([...elements, dup]);
    setSelectedId(dup.id);
  };

  const removeElement = (id) => {
    setElements((prev) => prev.filter((el) => el.id !== id));
    if (selectedId === id) setSelectedId(null);
    if (editingInlineId === id) setEditingInlineId(null);
  };

  const rotateSelected = () => {
    if (!selectedId) return;
    const item = elements.find((el) => el.id === selectedId);
    if (item) {
      updateElement(selectedId, { rotation: (item.rotation + 45) % 360 });
    }
  };

  const loadPreset = (preset) => {
    setElements(preset.elements.map((e) => ({ ...e, id: Date.now() + Math.random() })));
    setSelectedId(null);
    setEditingInlineId(null);
  };

  const handleSavePlan = () => {
    setSaveNotification(true);
    setTimeout(() => setSaveNotification(false), 2500);
  };

  const selectedElem = elements.find((el) => el.id === selectedId);

  return (
    <div className="glass-card" style={{ padding: 'var(--space-xl)', marginBottom: 'var(--space-2xl)' }}>
      {/* Header & Mode Tabs */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Layers size={22} color="var(--cartoon-pink, #FF6584)" /> Interactive Wedding Plan Canvas
          </h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            1st Click opens element properties — 2nd Click deselects & closes inspector.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
          <button
            className={`btn ${activeTab === 'canvas' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('canvas')}
            style={{ borderRadius: '12px' }}
          >
            <Grid size={16} /> 2D Floor Plan Canvas
          </button>
          <button
            className={`btn ${activeTab === 'location-map' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('location-map')}
            style={{ borderRadius: '12px' }}
          >
            <MapPin size={16} /> Party Location Maps
          </button>
        </div>
      </div>

      {activeTab === 'canvas' ? (
        <div>
          {/* Presets & View Toolbar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-md)', marginBottom: 'var(--space-md)' }}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>Presets:</span>
              {PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  className="btn btn-secondary btn-sm"
                  onClick={() => loadPreset(preset)}
                  style={{ fontSize: '0.75rem', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <Zap size={14} /> {preset.name}
                </button>
              ))}
            </div>

            {/* Utility Toolbar */}
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => setSnapToGrid(!snapToGrid)}
                style={{
                  background: snapToGrid ? '#FFD166' : '#FFFFFF',
                  color: '#1E1E24',
                  fontWeight: 700,
                  fontSize: '0.75rem',
                }}
                title="Toggle 20px magnetic grid snapping"
              >
                <Grid size={14} /> Grid Snap: {snapToGrid ? 'ON' : 'OFF'}
              </button>

              <button
                className="btn btn-primary btn-sm"
                onClick={() => {
                  const printWin = window.open('', '_blank');
                  if (!printWin) return;
                  printWin.document.write(`
                    <html>
                      <head><title>WiT Floorplan Layout Report</title></head>
                      <body style="font-family: sans-serif; padding: 40px; text-align: center;">
                        <h2>WiT 2D Floorplan Layout Report</h2>
                        <p>Event Floorplan Layout for Coordinators & Venue Staff</p>
                        <hr/>
                        <p><strong>Total Elements Configured:</strong> ${elements.length}</p>
                        <script>window.onload = function() { window.print(); }</script>
                      </body>
                    </html>
                  `);
                  printWin.document.close();
                }}
                style={{ fontSize: '0.75rem', gap: '6px' }}
                title="Export printable floorplan layout report"
              >
                <Printer size={14} /> Export Report
              </button>

              <button className="btn btn-ghost btn-sm" onClick={() => setZoomLevel((z) => Math.max(0.7, z - 0.1))} title="Zoom Out">
                <ZoomOut size={14} />
              </button>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, minWidth: '40px', textAlign: 'center' }}>
                {Math.round(zoomLevel * 100)}%
              </span>
              <button className="btn btn-ghost btn-sm" onClick={() => setZoomLevel((z) => Math.min(1.4, z + 0.1))} title="Zoom In">
                <ZoomIn size={14} />
              </button>
              <button className="btn btn-ghost btn-sm" onClick={() => setZoomLevel(1)} title="Reset View">
                <Maximize2 size={14} />
              </button>

              <button className="btn btn-primary btn-sm" onClick={handleSavePlan}>
                <Save size={14} /> Save Layout Plan
              </button>
            </div>
          </div>

          {/* Active Element Full Property Inspector Bar */}
          <AnimatePresence>
            {selectedElem && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                style={{
                  background: '#FFFDF9',
                  border: '3.5px solid #1E1E24',
                  borderRadius: '16px',
                  padding: '10px 16px',
                  boxShadow: '4px 4px 0px #1E1E24',
                  marginBottom: 'var(--space-md)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}
              >
                {/* Label Edit */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: '1 1 240px' }}>
                  <Edit3 size={16} color="#FF6584" />
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#1E1E24', whiteSpace: 'nowrap' }}>Label:</span>
                  <input
                    type="text"
                    value={selectedElem.label}
                    onChange={(e) => updateElement(selectedElem.id, { label: e.target.value })}
                    style={{
                      flex: 1,
                      padding: '6px 10px',
                      border: '2px solid #1E1E24',
                      borderRadius: '8px',
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      color: '#1E1E24',
                      background: '#FFFFFF',
                      outline: 'none',
                      boxShadow: '2px 2px 0px #1E1E24',
                    }}
                    placeholder="Element Label Name"
                  />
                </div>

                {/* Dimensions: Width & Height */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>W:</span>
                    <button
                      className="btn btn-secondary btn-sm"
                      style={{ padding: '2px 6px' }}
                      onClick={() => updateElement(selectedElem.id, { width: Math.max(60, selectedElem.width - 10) })}
                    >
                      -
                    </button>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, minWidth: '36px', textAlign: 'center' }}>{selectedElem.width}px</span>
                    <button
                      className="btn btn-secondary btn-sm"
                      style={{ padding: '2px 6px' }}
                      onClick={() => updateElement(selectedElem.id, { width: Math.min(400, selectedElem.width + 10) })}
                    >
                      +
                    </button>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>H:</span>
                    <button
                      className="btn btn-secondary btn-sm"
                      style={{ padding: '2px 6px' }}
                      onClick={() => updateElement(selectedElem.id, { height: Math.max(40, selectedElem.height - 10) })}
                    >
                      -
                    </button>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, minWidth: '36px', textAlign: 'center' }}>{selectedElem.height}px</span>
                    <button
                      className="btn btn-secondary btn-sm"
                      style={{ padding: '2px 6px' }}
                      onClick={() => updateElement(selectedElem.id, { height: Math.min(300, selectedElem.height + 10) })}
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Swatches & Action Buttons */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    {COLOR_SWATCHES.slice(0, 5).map((c) => (
                      <div
                        key={c}
                        onClick={() => updateElement(selectedElem.id, { color: c })}
                        style={{
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          background: c,
                          border: selectedElem.color === c ? '2.5px solid #1E1E24' : '1.5px solid #1E1E24',
                          cursor: 'pointer',
                          transform: selectedElem.color === c ? 'scale(1.15)' : 'none',
                          boxShadow: '1px 1px 0px #1E1E24',
                        }}
                      />
                    ))}
                  </div>

                  <button className="btn btn-secondary btn-sm" onClick={rotateSelected} title="Rotate 45°">
                    <RotateCw size={14} /> Rotate
                  </button>
                  <button className="btn btn-secondary btn-sm" onClick={() => duplicateElement(selectedElem.id)} title="Duplicate">
                    <Copy size={14} /> Duplicate
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => removeElement(selectedElem.id)} title="Delete">
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Canvas Work Area & Sidebar Palette */}
          <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 'var(--space-md)' }}>
            {/* Elements Palette */}
            <div style={{ background: 'var(--bg-secondary)', border: '2.5px solid #1E1E24', borderRadius: '16px', padding: 'var(--space-md)', boxShadow: '3px 3px 0px #1E1E24' }}>
              <p style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: 'var(--space-sm)', color: '#1E1E24', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Plus size={14} /> Add Party Zones
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {ELEMENT_TYPES.map((elem) => {
                  const ElemIcon = elem.icon;
                  return (
                    <button
                      key={elem.type}
                      onClick={() => addElement(elem.type)}
                      style={{
                        padding: '8px 12px',
                        borderRadius: '10px',
                        border: '2px solid #1E1E24',
                        background: '#FFFFFF',
                        textAlign: 'left',
                        fontSize: '0.8125rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        boxShadow: '2px 2px 0px #1E1E24',
                        transition: 'transform 0.1s ease',
                      }}
                      onMouseOver={(e) => (e.currentTarget.style.transform = 'translate(-2px, -2px)')}
                      onMouseOut={(e) => (e.currentTarget.style.transform = 'none')}
                    >
                      <ElemIcon size={16} color="#1E1E24" /> {elem.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Ultra-Smooth Vector Canvas Box */}
            <div
              ref={canvasRef}
              style={{
                position: 'relative',
                height: '520px',
                background: '#FFFDF9',
                border: '3.5px solid #1E1E24',
                borderRadius: '18px',
                boxShadow: '5px 5px 0px #1E1E24',
                backgroundImage: snapToGrid ? 'radial-gradient(#1E1E24 10%, transparent 11%)' : 'none',
                backgroundSize: '20px 20px',
                overflow: 'hidden',
                touchAction: 'none',
              }}
              onClick={() => {
                setSelectedId(null);
                setEditingInlineId(null);
              }}
            >
              {/* Scalable Canvas Group */}
              <div
                style={{
                  transform: `scale(${zoomLevel})`,
                  transformOrigin: 'top left',
                  width: '100%',
                  height: '100%',
                  position: 'relative',
                  transition: 'transform 0.1s ease-out',
                }}
              >
                {/* Canvas Items */}
                {elements.map((el) => {
                  const isSel = el.id === selectedId;
                  const isInlineEdit = el.id === editingInlineId;

                  return (
                    <div
                      key={el.id}
                      onPointerDown={(e) => handlePointerDown(e, el.id)}
                      onPointerMove={handlePointerMove}
                      onPointerUp={handlePointerUp}
                      onClick={(e) => handleElementClick(e, el.id)}
                      onDoubleClick={(e) => {
                        e.stopPropagation();
                        setSelectedId(el.id);
                        setEditingInlineId(el.id);
                      }}
                      style={{
                        position: 'absolute',
                        left: el.x,
                        top: el.y,
                        width: el.width,
                        height: el.height,
                        background: el.color || '#FFD166',
                        border: isSel ? '4px solid #FF6584' : '2.5px solid #1E1E24',
                        borderRadius: el.type === 'table-round' ? '50%' : '14px',
                        boxShadow: isSel ? '6px 6px 0px #1E1E24' : '3px 3px 0px #1E1E24',
                        cursor: draggingId === el.id ? 'grabbing' : 'grab',
                        transform: `rotate(${el.rotation}deg)`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '6px',
                        zIndex: isSel ? 30 : 1,
                        transition: draggingId === el.id ? 'none' : 'box-shadow 0.15s ease, border-color 0.15s ease',
                      }}
                    >
                      {/* Double Click Direct Inline Editable Label Input */}
                      {isInlineEdit ? (
                        <input
                          type="text"
                          autoFocus
                          value={el.label}
                          onClick={(e) => e.stopPropagation()}
                          onPointerDown={(e) => e.stopPropagation()}
                          onChange={(e) => updateElement(el.id, { label: e.target.value })}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') setEditingInlineId(null);
                          }}
                          onBlur={() => setEditingInlineId(null)}
                          style={{
                            width: '85%',
                            padding: '4px 6px',
                            border: '2px solid #1E1E24',
                            borderRadius: '6px',
                            fontSize: '0.8rem',
                            fontWeight: 700,
                            color: '#1E1E24',
                            background: '#FFFFFF',
                            textAlign: 'center',
                            outline: 'none',
                          }}
                        />
                      ) : (
                        <span
                          style={{
                            fontSize: '0.85rem',
                            fontWeight: 700,
                            color: '#1E1E24',
                            textAlign: 'center',
                            lineHeight: 1.2,
                            padding: '0 4px',
                            userSelect: 'none',
                            pointerEvents: 'none',
                          }}
                        >
                          {el.label}
                        </span>
                      )}

                      {/* Small Active Badge Indicator */}
                      {isSel && !isInlineEdit && (
                        <span style={{ fontSize: '0.65rem', fontWeight: 700, color: '#1E1E24', marginTop: '2px', opacity: 0.85, pointerEvents: 'none' }}>
                          Selected
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Party Location Map Manager Tab */
        <div>
          <p style={{ fontSize: '0.9375rem', fontWeight: 600, color: '#1E1E24', marginBottom: 'var(--space-md)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <MapPin size={16} color="var(--cartoon-pink, #FF6584)" /> Manage Event & Wedding Party Map Pins:
          </p>
          <div style={{ display: 'grid', gap: 'var(--space-lg)' }}>
            <InteractiveMapPicker
              currentWedding={currentWedding}
              locationName={currentWedding?.venue || 'Main Wedding Venue'}
              address={currentWedding?.venue || ''}
              latitude={currentWedding?.latitude || 11.5564}
              longitude={currentWedding?.longitude || 104.9282}
              onChange={() => {}}
            />
          </div>
        </div>
      )}

      {/* Save Toast Notification */}
      <AnimatePresence>
        {saveNotification && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            style={{
              position: 'fixed',
              bottom: '24px',
              right: '24px',
              background: '#06D6A0',
              border: '3px solid #1E1E24',
              borderRadius: '14px',
              padding: '12px 20px',
              boxShadow: '4px 4px 0px #1E1E24',
              color: '#1E1E24',
              fontWeight: 700,
              fontSize: '0.9rem',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              zIndex: 300,
            }}
          >
            <Check size={18} /> Wedding Layout Plan Saved Successfully!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
