import { C, F } from '../../theme'
import { mName, fDate } from '../../utils'
import StatCard from '../StatCard'
import Badge from '../Badge'
import SectionHeader from '../SectionHeader'
import Icon from '../Icon'

export default function TutorDashboard({ tutor, settings }) {
  const confirmed = tutor.sessions.filter(s => s.confirmed)
  const pending   = tutor.sessions.filter(s => !s.confirmed)
  const total     = confirmed.length * settings.ratePerSession

  return (
    <>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 10, color: C.muted, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 4 }}>Welcome back</div>
        <h1 style={{ fontSize: 36, fontFamily: F.h, margin: '0 0 8px', color: C.text }}>{tutor.name}</h1>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {tutor.modules.map(c => (
            <span key={c} style={{ padding: '4px 11px', background: 'rgba(200,168,64,0.1)', border: '1px solid rgba(200,168,64,0.3)', borderRadius: 2, fontSize: 11, color: C.gold, fontWeight: 600 }}>
              {mName(c)}
            </span>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 32 }}>
        <StatCard icon={<Icon name="calendar"    size={24} color={C.navy}  />} label="Sessions"  value={tutor.sessions.length} color={C.navy}  />
        <StatCard icon={<Icon name="checkCircle" size={24} color={C.green} />} label="Confirmed" value={confirmed.length}       color={C.green} />
        <StatCard icon={<Icon name="dollarSign"  size={24} color={C.gold}  />} label="Earned"    value={`R${total}`}            color={C.gold}  />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div>
          <SectionHeader title="Pending Confirmation" />
          {pending.length === 0
            ? <div style={{ fontSize: 13, color: C.muted }}>All sessions confirmed</div>
            : pending.map(s => (
              <div key={s.id} style={{ padding: '12px 16px', background: '#FFFFFF', border: `1px solid ${C.border}`, borderRadius: 2, borderLeft: `3px solid ${C.amber}`, marginBottom: 8 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{mName(s.module)}</div>
                <div style={{ fontSize: 12, color: C.muted, marginTop: 3 }}>{fDate(s.date)} · {s.students} students</div>
                <Badge color={C.amber} bg={C.amberBg} border={C.amberBd} style={{ marginTop: 6 }}>Pending</Badge>
              </div>
            ))
          }
        </div>

        <div>
          <SectionHeader title="Recent Confirmed" />
          {confirmed.slice(-4).reverse().map((s, i) => (
            <div key={s.id} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '10px 0', borderBottom: i < Math.min(confirmed.length, 4) - 1 ? `1px solid ${C.border}` : 'none' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: C.green, flexShrink: 0 }} />
              <div style={{ flex: 1, fontSize: 13, color: C.text }}>{mName(s.module)}</div>
              <div style={{ fontSize: 12, color: C.muted }}>{fDate(s.date)}</div>
            </div>
          ))}
          {confirmed.length === 0 && <div style={{ fontSize: 13, color: C.muted }}>No confirmed sessions yet</div>}
        </div>
      </div>
    </>
  )
}
