import { useState } from 'react'
import { C, F } from '../../theme'
import { autoFlag, statusColor, statusLabel, fDate } from '../../utils'
import Card from '../Card'
import Badge from '../Badge'
import FlagBadge from './FlagBadge'

const FILTERS = ['all', 'pending', 'under_review', 'approved', 'rejected']

export default function ApplicationsList({ applications, onSelect }) {
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all'
    ? applications
    : applications.filter(a => a.status === filter)

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 36, fontFamily: F.h, margin: '0 0 4px', color: C.text }}>Applications</h1>
          <p style={{ fontSize: 13, color: C.muted, margin: 0 }}>{applications.length} total</p>
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {FILTERS.map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              style={{ padding: '6px 13px', borderRadius: 2, fontSize: 11, fontWeight: 600, border: `1.5px solid ${filter === s ? C.gold : C.border}`, background: filter === s ? C.gold : 'transparent', color: filter === s ? C.navy : C.muted, cursor: 'pointer', fontFamily: F.b, textTransform: 'capitalize' }}
            >
              {s === 'under_review' ? 'Under Review' : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.2fr 1fr 1fr 1fr 1fr', padding: '10px 20px', background: '#FAFAF8', borderBottom: `1px solid ${C.border}` }}>
          {['Applicant', 'Student No.', 'Modules', 'Flag', 'Status', 'Submitted'].map(h => (
            <div key={h} style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.muted }}>{h}</div>
          ))}
        </div>

        {filtered.map((app, i) => {
          const flag = autoFlag(app)
          const sc = statusColor(app.status)
          return (
            <div
              key={app.id}
              onClick={() => onSelect(app)}
              style={{ display: 'grid', gridTemplateColumns: '2fr 1.2fr 1fr 1fr 1fr 1fr', padding: '13px 20px', borderBottom: i < filtered.length - 1 ? `1px solid ${C.border}` : 'none', cursor: 'pointer', alignItems: 'center', transition: 'background 0.1s' }}
              onMouseEnter={e => e.currentTarget.style.background = '#FAFAF8'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{app.name}</div>
                <div style={{ fontSize: 11, color: C.muted }}>{app.email}</div>
              </div>
              <div style={{ fontSize: 12, color: C.muted }}>{app.studentNumber}</div>
              <div style={{ fontSize: 12, color: C.muted }}>{app.appliedModules.length}</div>
              <FlagBadge flag={flag} />
              <Badge bg={sc.bg} color={sc.color} border={sc.border}>{statusLabel(app.status)}</Badge>
              <div style={{ fontSize: 12, color: C.muted }}>{fDate(app.submittedAt)}</div>
            </div>
          )
        })}

        {filtered.length === 0 && (
          <div style={{ padding: '40px', textAlign: 'center', color: C.muted, fontSize: 13 }}>No applications found</div>
        )}
      </Card>
    </>
  )
}
