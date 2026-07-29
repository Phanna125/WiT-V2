import { useState, useEffect } from 'react';
import { MapPin, Navigation, Compass, Check, Search, ExternalLink } from 'lucide-react';

export default function InteractiveMapPicker({ 
  currentWedding, 
  locationName = '', 
  address = '', 
  latitude = '', 
  longitude = '', 
  onChange 
}) {
  const [mapMode, setMapMode] = useState(
    currentWedding?.venue && locationName === currentWedding.venue ? 'main' : 'custom'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  // If user switches to 'main', sync with main wedding venue details
  useEffect(() => {
    if (mapMode === 'main' && currentWedding) {
      onChange({
        location: currentWedding.venue || 'Main Wedding Venue',
        address: currentWedding.address || currentWedding.venue || '',
        latitude: currentWedding.latitude || 11.5564,
        longitude: currentWedding.longitude || 104.9282,
        isMainLocation: true,
      });
    }
  }, [mapMode, currentWedding]);

  const handleCustomSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    
    // Check if Google Maps URL with @lat,lng was pasted
    const match = searchQuery.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (match) {
      const lat = parseFloat(match[1]);
      const lng = parseFloat(match[2]);
      onChange({
        location: locationName || searchQuery.split(',')[0],
        address: searchQuery,
        latitude: lat,
        longitude: lng,
        isMainLocation: false,
      });
      setIsSearching(false);
      return;
    }

    // Default search fallback using nominatim OpenStreetMap API
    fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) {
          const first = data[0];
          onChange({
            location: locationName || first.display_name.split(',')[0],
            address: first.display_name,
            latitude: parseFloat(first.lat),
            longitude: parseFloat(first.lon),
            isMainLocation: false,
          });
        }
      })
      .catch(() => {})
      .finally(() => setIsSearching(false));
  };

  const currentLat = latitude || 11.5564;
  const currentLng = longitude || 104.9282;
  const mapIframeUrl = `https://maps.google.com/maps?q=${currentLat},${currentLng}&z=15&output=embed`;

  return (
    <div className="map-picker-container" style={{ margin: 'var(--space-md) 0' }}>
      <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: 'var(--space-sm)' }}>
        <MapPin size={16} color="var(--cartoon-pink, #FF6584)" />
        Wedding Event Location & Party Map Choice
      </label>

      {/* Choice Selector Tabs */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-sm)', marginBottom: 'var(--space-md)' }}>
        <button
          type="button"
          onClick={() => setMapMode('main')}
          style={{
            padding: '10px 14px',
            borderRadius: '12px',
            border: mapMode === 'main' ? '2.5px solid #1E1E24' : '1px solid var(--border-color)',
            background: mapMode === 'main' ? '#FFD166' : 'var(--bg-card)',
            color: '#1E1E24',
            fontWeight: mapMode === 'main' ? 700 : 500,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            boxShadow: mapMode === 'main' ? '3px 3px 0px #1E1E24' : 'none',
            transition: 'all 0.15s ease',
          }}
        >
          <Check size={16} style={{ opacity: mapMode === 'main' ? 1 : 0 }} />
          Use Main Wedding Venue Map
        </button>

        <button
          type="button"
          onClick={() => setMapMode('custom')}
          style={{
            padding: '10px 14px',
            borderRadius: '12px',
            border: mapMode === 'custom' ? '2.5px solid #1E1E24' : '1px solid var(--border-color)',
            background: mapMode === 'custom' ? '#4ECDC4' : 'var(--bg-card)',
            color: '#1E1E24',
            fontWeight: mapMode === 'custom' ? 700 : 500,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            boxShadow: mapMode === 'custom' ? '3px 3px 0px #1E1E24' : 'none',
            transition: 'all 0.15s ease',
          }}
        >
          <Compass size={16} />
          Custom Party Location Map
        </button>
      </div>

      {mapMode === 'main' ? (
        <div style={{ padding: 'var(--space-md)', background: '#FFFDF9', border: '2px solid #1E1E24', borderRadius: '12px', marginBottom: 'var(--space-md)' }}>
          <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#1E1E24', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <MapPin size={16} color="var(--cartoon-pink, #FF6584)" /> Linked to Main Wedding Venue: <strong>{currentWedding?.venue || 'Main Venue'}</strong>
          </p>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            This event will automatically use the main wedding location map coordinates.
          </p>
        </div>
      ) : (
        <div style={{ marginBottom: 'var(--space-md)' }}>
          {/* Custom Location Search */}
          <div style={{ display: 'flex', gap: 'var(--space-xs)', marginBottom: 'var(--space-md)' }}>
            <input
              type="text"
              className="form-input"
              placeholder="Search address or paste Google Maps URL..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCustomSearch(e)}
              style={{ flex: 1 }}
            />
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleCustomSearch}
              disabled={isSearching}
            >
              <Search size={16} /> {isSearching ? 'Pinning...' : 'Find Pin'}
            </button>
          </div>
        </div>
      )}

      {/* Embedded Interactive Map Preview */}
      <div
        style={{
          border: '2.5px solid #1E1E24',
          borderRadius: '16px',
          overflow: 'hidden',
          boxShadow: '4px 4px 0px #1E1E24',
          background: '#000',
          position: 'relative',
          height: '180px',
        }}
      >
        <iframe
          title="Event Map Preview"
          width="100%"
          height="100%"
          frameBorder="0"
          scrolling="no"
          marginHeight="0"
          marginWidth="0"
          src={mapIframeUrl}
          style={{ border: 0, filter: 'contrast(1.05)' }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '10px',
            right: '10px',
            background: '#FFFFFF',
            border: '2px solid #1E1E24',
            borderRadius: '8px',
            padding: '4px 10px',
            fontSize: '0.75rem',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            boxShadow: '2px 2px 0px #1E1E24',
          }}
        >
          <Navigation size={12} color="#FF6584" />
          {currentLat.toString().slice(0, 7)}, {currentLng.toString().slice(0, 7)}
        </div>
      </div>
    </div>
  );
}
