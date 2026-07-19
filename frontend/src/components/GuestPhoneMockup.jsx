import {
  Bell,
  CalendarDays,
  Camera,
  CheckCircle2,
  Gift,
  Heart,
  MapPin,
  Mic,
  Sparkles,
} from 'lucide-react';

const scheduleItems = [
  { time: '4:00 PM', label: 'Garden ceremony' },
  { time: '5:30 PM', label: 'Cocktail hour' },
  { time: '7:00 PM', label: 'Dinner reception' },
];

export default function GuestPhoneMockup() {
  return (
    <div className="guest-phone-shell" aria-label="Guest dashboard preview">
      <div className="guest-phone-screen">
        <div className="guest-phone-status">
          <span>9:41</span>
          <span className="guest-phone-island" />
          <span>5G</span>
        </div>

        <header className="guest-phone-header">
          <div>
            <p className="guest-phone-kicker">Phal & Phanna</p>
            <h3>Guest Pass</h3>
          </div>
          <button className="guest-phone-icon" aria-label="Notifications">
            <Bell size={16} />
          </button>
        </header>

        <section className="guest-hero-card">
          <div>
            <span className="guest-pill">
              <CheckCircle2 size={13} />
              RSVP confirmed
            </span>
            <h4>Saturday, Oct 26</h4>
            <p>Meadowbrook Gardens</p>
          </div>
          <Heart size={34} fill="#ff8099" strokeWidth={1.5} />
        </section>

        <section className="guest-action-grid">
          <article>
            <MapPin size={18} />
            <span>Directions</span>
          </article>
          <article>
            <Gift size={18} />
            <span>Gift QR</span>
          </article>
          <article>
            <Camera size={18} />
            <span>Photos</span>
          </article>
          <article>
            <Mic size={18} />
            <span>Voice note</span>
          </article>
        </section>

        <section className="guest-card">
          <div className="guest-card-title">
            <CalendarDays size={17} />
            <h4>Today schedule</h4>
          </div>
          <div className="guest-timeline">
            {scheduleItems.map((item) => (
              <div key={item.time} className="guest-timeline-item">
                <span>{item.time}</span>
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="guest-card guest-note-card">
          <div>
            <Sparkles size={17} />
            <p>Bring your invitation QR to check in faster at the welcome desk.</p>
          </div>
        </section>

        <nav className="guest-tabbar" aria-label="Guest portal navigation">
          <span className="active">Home</span>
          <span>Map</span>
          <span>Gift</span>
          <span>Media</span>
        </nav>
      </div>
    </div>
  );
}
