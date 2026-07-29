import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Calendar, DollarSign, Image, Mic, TrendingUp, TrendingDown, Clock } from 'lucide-react';
import { useWeddingStore } from '../../store/useStore';
import WeddingPlanCanvas from '../../components/WeddingPlanCanvas';
import AnnouncementsManager from './components/AnnouncementsManager';

export default function DashboardHome() {
  const { currentWedding, stats, fetchStats } = useWeddingStore();

  useEffect(() => {
    if (currentWedding) fetchStats(currentWedding.id);
  }, [currentWedding]);

  if (!stats) {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-lg)' }}>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="skeleton" style={{ height: '120px', borderRadius: 'var(--radius-lg)' }} />
        ))}
      </div>
    );
  }

  const statCards = [
    { label: 'Total Guests', value: stats.totalGuests, icon: Users, color: 'var(--color-brand-pink)' },
    { label: 'Attending', value: stats.totalAttending, icon: TrendingUp, color: 'var(--color-success)' },
    { label: 'Declined', value: stats.totalDeclined, icon: TrendingDown, color: 'var(--color-error)' },
    { label: 'Pending', value: stats.totalPending, icon: Clock, color: 'var(--color-warning)' },
  ];

  const budgetPercent = stats.budgetCap > 0
    ? Math.min((stats.totalActualSpent / stats.budgetCap) * 100, 100)
    : 0;

  return (
    <div>
      <motion.h2 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 500, marginBottom: 'var(--space-xl)', color: 'var(--text-primary)' }}>
        Wedding Overview & Plan Builder
      </motion.h2>

      {/* Full & Powerful Interactive Wedding Plan Canvas */}
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <WeddingPlanCanvas />
      </motion.div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-lg)', marginBottom: 'var(--space-2xl)' }}>
        {statCards.map((card, i) => (
          <motion.div key={card.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }} className="glass-card stat-card">
            <card.icon size={24} color={card.color} style={{ marginBottom: 'var(--space-sm)' }} />
            <div className="stat-value" style={{ color: card.color }}>{card.value}</div>
            <div className="stat-label">{card.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Live Couple Announcements Broadcast Manager */}
      <AnnouncementsManager />

      {/* Budget Overview */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-lg)', marginBottom: 'var(--space-2xl)' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="glass-card" style={{ padding: 'var(--space-xl)' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 500, marginBottom: 'var(--space-lg)', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)' }}>
            <DollarSign size={20} color="var(--accent)" /> Budget Summary
          </h3>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-md)' }}>
            <div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Spent</p>
              <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>${(stats.totalActualSpent || 0).toLocaleString()}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Budget Cap</p>
              <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>${(stats.budgetCap || 0).toLocaleString()}</p>
            </div>
          </div>

          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${budgetPercent}%` }} />
          </div>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 'var(--space-xs)', textAlign: 'right' }}>
            {budgetPercent.toFixed(1)}% used
          </p>

          {stats.perHeadCost > 0 && (
            <div style={{ marginTop: 'var(--space-lg)', padding: 'var(--space-md)', background: 'rgba(183,110,121,0.05)', borderRadius: 'var(--radius-md)' }}>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                Per-head cost: <strong style={{ color: 'var(--accent)' }}>${stats.perHeadCost.toFixed(2)}</strong>
                <span style={{ marginLeft: '8px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  ({stats.totalAttending + stats.totalPlusOnes} attending)
                </span>
              </p>
            </div>
          )}
        </motion.div>

        {/* Who-Paid-What */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="glass-card" style={{ padding: 'var(--space-xl)' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 500, marginBottom: 'var(--space-lg)', color: 'var(--text-primary)' }}>
            Who Paid What
          </h3>

          {stats.contributorTotals && Object.keys(stats.contributorTotals).length > 0 ? (
            Object.entries(stats.contributorTotals).map(([contributor, amount]) => {
              const percent = stats.totalActualSpent > 0 ? (amount / stats.totalActualSpent) * 100 : 0;
              return (
                <div key={contributor} style={{ marginBottom: 'var(--space-md)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{contributor}</span>
                    <span style={{ fontSize: '0.875rem', color: 'var(--accent)', fontWeight: 600 }}>${amount.toLocaleString()}</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${percent}%` }} />
                  </div>
                </div>
              );
            })
          ) : (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              Add contributors to budget items to see the breakdown
            </p>
          )}
        </motion.div>
      </div>

      {/* Event RSVP Breakdown */}
      {stats.eventStats && stats.eventStats.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="glass-card" style={{ padding: 'var(--space-xl)' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 500, marginBottom: 'var(--space-lg)', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)' }}>
            <Calendar size={20} color="var(--accent)" /> RSVP by Event
          </h3>

          <table className="data-table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Attending</th>
                <th>Declined</th>
                <th>Pending</th>
              </tr>
            </thead>
            <tbody>
              {stats.eventStats.map((es) => (
                <tr key={es.eventId}>
                  <td style={{ fontWeight: 500 }}>{es.eventName}</td>
                  <td><span className="badge badge-success">{es.attending}</span></td>
                  <td><span className="badge badge-error">{es.declined}</span></td>
                  <td><span className="badge badge-warning">{es.pending}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}

      {/* Quick Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-lg)', marginTop: 'var(--space-2xl)' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
          className="glass-card stat-card">
          <Image size={24} color="var(--color-brand-pink)" style={{ marginBottom: 'var(--space-sm)' }} />
          <div className="stat-value">{stats.mediaCount || 0}</div>
          <div className="stat-label">Photos/Videos</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
          className="glass-card stat-card">
          <Mic size={24} color="var(--color-brand-purple)" style={{ marginBottom: 'var(--space-sm)' }} />
          <div className="stat-value">{stats.audioCount || 0}</div>
          <div className="stat-label">Voice Messages</div>
        </motion.div>
      </div>
    </div>
  );
}
