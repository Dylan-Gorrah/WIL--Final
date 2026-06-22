import { C, F } from '../../theme'
import { autoFlag, statusColor, statusLabel, fDate } from '../../utils'
import Card from '../Card'
import StatCard from '../StatCard'
import Badge from '../Badge'
import Icon from '../Icon'
import FlagBadge from './FlagBadge'

export default function AdminDashboard({ applications, tutors, settings, onViewApp }) {
  const pending   = applications.filter(a => a.status === 'pending' || a.status === 'under_review')
  const confirmed = t => t.sessions.filter(s => s.confirmed && !s.paid).length
  const totalSess = tutors.reduce((s, t) => s + confirmed(t), 0)
  const totalPay  = tutors.reduce((s, t) => s + confirmed(t) * settings.ratePerSession, 0)

  return (
    <>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 36, fontFamily: F.h, margin: '0 0 4px', color: C.text }}>Dashboard</h1>
        <p style={{ fontSize: 13, color: C.muted, margin: 0 }}>Overview</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 32 }}>
        <StatCard icon={<Icon name="clipboardList" size={24} color={C.amber} />} label="Pending"     value={pending.length}                     color={C.amber} />
        <StatCard icon={<Icon name="users"         size={24} color={C.gold}  />} label="Tutors"      value={tutors.length}                       color={C.gold}  />
        <StatCard icon={<Icon name="calendarCheck" size={24} color={C.navy}  />} label="Sessions"    value={totalSess}                           color={C.navy}  />
        <StatCard icon={<Icon name="dollarSign"    size={24} color={C.green} />} label="Outstanding" value={`R${totalPay.toLocaleString()}`}     color={C.green} />
      </div>

      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '14px 20px', borderBottom: `1px solid ${C.border}`, fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.muted, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Recent Applications</span>
          <button onClick={() => onViewApp(null, 'list')} style={{ background: 'none', border: 'none', color: C.gold, fontSize: 12, cursor: 'pointer', fontFamily: F.b, fontWeight: 600 }}>View all →</button>
        </div>
        {applications.slice(0, 5).map((app, i) => {
          const flag = autoFlag(app)
          const sc = statusColor(app.status)
          return (
            <div
              key={app.id}
              onClick={() => onViewApp(app)}
              style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '13px 20px', borderBottom: i < 4 ? `1px solid ${C.border}` : 'none', cursor: 'pointer', transition: 'background 0.12s' }}
              onMouseEnter={e => e.currentTarget.style.background = '#FAFAF8'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{app.name}</div>
                <div style={{ fontSize: 11, color: C.muted }}>{app.studentNumber} · {app.appliedModules.join(', ')}</div>
              </div>
              <FlagBadge flag={flag} />
              <Badge bg={sc.bg} color={sc.color} border={sc.border}>{statusLabel(app.status)}</Badge>
              <span style={{ color: C.muted, fontSize: 12 }}>›</span>
            </div>
          )
        })}
        {applications.length === 0 && (
          <div style={{ padding: '40px', textAlign: 'center', color: C.muted, fontSize: 13 }}>No applications yet</div>
        )}
      </Card>
    </>
  )
}
