import { C, F } from '../../theme'
import { fDate } from '../../utils'
import Card from '../Card'

export default function TutorsList({ tutors, settings, onSelect }) {
  const confirmedUnpaid = t => t.sessions.filter(s => s.confirmed && !s.paid).length

  return (
    <>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 36, fontFamily: F.h, margin: '0 0 4px', color: C.text }}>Tutors</h1>
        <p style={{ fontSize: 13, color: C.muted, margin: 0 }}>{tutors.length} active</p>
      </div>

      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr 1fr 1fr 1fr 1fr', padding: '10px 20px', background: '#FAFAF8', borderBottom: `1px solid ${C.border}` }}>
          {['Tutor', 'Modules', 'Sessions', 'Docs', 'Owed', 'Since'].map(h => (
            <div key={h} style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.muted }}>{h}</div>
          ))}
        </div>

        {tutors.map((t, i) => {
          const conf = confirmedUnpaid(t)
          const pay  = conf * settings.ratePerSession
          return (
            <div
              key={t.id}
              onClick={() => onSelect(t)}
              style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr 1fr 1fr 1fr 1fr', padding: '13px 20px', borderBottom: i < tutors.length - 1 ? `1px solid ${C.border}` : 'none', cursor: 'pointer', alignItems: 'center', transition: 'background 0.1s' }}
              onMouseEnter={e => e.currentTarget.style.background = '#FAFAF8'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{t.name}</div>
                <div style={{ fontSize: 11, color: C.muted }}>{t.email}</div>
              </div>
              <div style={{ fontSize: 12, color: C.muted }}>{t.modules.join(', ')}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{conf}</div>
              <div style={{ fontSize: 13, color: C.text }}>{t.attendanceDocs.length}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.gold }}>R{pay}</div>
              <div style={{ fontSize: 12, color: C.muted }}>{fDate(t.approvedAt)}</div>
            </div>
          )
        })}

        {tutors.length === 0 && (
          <div style={{ padding: '40px', textAlign: 'center', color: C.muted, fontSize: 13 }}>No active tutors yet</div>
        )}
      </Card>
    </>
  )
}
