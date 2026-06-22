import { C, F } from '../../theme'
import { mName, fDate, downloadCSV } from '../../utils'
import Card from '../Card'
import SectionHeader from '../SectionHeader'
import Button from '../Button'
import Icon from '../Icon'

export default function PayEarnings({ tutor, settings }) {
  const confirmed = tutor.sessions.filter(s => s.confirmed)
  const pending   = tutor.sessions.filter(s => !s.confirmed)
  const total     = confirmed.length * settings.ratePerSession

  function exportCSV() {
    const rows = confirmed.map(s => ({
      Date:    s.date,
      Module:  mName(s.module),
      Students: s.students,
      Rate:    settings.ratePerSession,
      Amount:  settings.ratePerSession,
      Status:  'Confirmed',
    }))
    downloadCSV(rows, `${tutor.name.replace(/\s+/g, '_')}_earnings.csv`)
  }

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <h1 style={{ fontSize: 36, fontFamily: F.h, margin: 0, color: C.text }}>Pay & Earnings</h1>
        <Button variant="outline" onClick={exportCSV} disabled={confirmed.length === 0}>
          <Icon name="download" size={14} /> Export CSV
        </Button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 24 }}>
        {/* Session breakdown table */}
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr 1fr 1fr', padding: '10px 20px', background: '#FAFAF8', borderBottom: `1px solid ${C.border}` }}>
            {['Date', 'Module', 'Students', 'Rate', 'Amount'].map(h => (
              <div key={h} style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.muted }}>{h}</div>
            ))}
          </div>

          {confirmed.map((s, i) => (
            <div key={s.id} style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr 1fr 1fr', padding: '12px 20px', borderBottom: i < confirmed.length - 1 ? `1px solid ${C.border}` : 'none', alignItems: 'center' }}>
              <div style={{ fontSize: 13, color: C.text }}>{fDate(s.date)}</div>
              <div style={{ fontSize: 12, color: C.text }}>{mName(s.module)}</div>
              <div style={{ fontSize: 13, color: C.text }}>{s.students}</div>
              <div style={{ fontSize: 13, color: C.muted }}>R{settings.ratePerSession}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.green }}>R{settings.ratePerSession}</div>
            </div>
          ))}

          {confirmed.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr 1fr 1fr', padding: '13px 20px', background: '#FAFAF8', borderTop: `2px solid ${C.border}` }}>
              <div style={{ gridColumn: '1/5', fontSize: 13, fontWeight: 600, color: C.text }}>Total ({confirmed.length} sessions)</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: C.gold }}>R{total}</div>
            </div>
          )}

          {confirmed.length === 0 && (
            <div style={{ padding: '48px', textAlign: 'center', color: C.muted, fontSize: 13 }}>
              No confirmed sessions yet. Confirmed sessions appear here once an admin verifies them.
            </div>
          )}
        </Card>

        {/* Summary sidebar */}
        <div>
          <Card style={{ marginBottom: 14 }}>
            <SectionHeader title="Summary" />
            <div style={{ fontSize: 48, fontFamily: F.h, color: C.gold, lineHeight: 1, marginBottom: 4 }}>R{total}</div>
            <div style={{ fontSize: 12, color: C.muted, marginBottom: 16, paddingBottom: 14, borderBottom: `1px solid ${C.border}` }}>
              {confirmed.length} confirmed session{confirmed.length !== 1 ? 's' : ''}
            </div>
            {[
              ['Rate per session', `R${settings.ratePerSession}`, ''],
              ['Pending',          `R${pending.length * settings.ratePerSession}`, C.amber],
              ['Projected total',  `R${tutor.sessions.length * settings.ratePerSession}`, C.gold],
            ].map(([k, v, c]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 7 }}>
                <span style={{ color: C.muted }}>{k}</span>
                <span style={{ fontWeight: 600, color: c || C.text }}>{v}</span>
              </div>
            ))}
          </Card>

          <Button full onClick={exportCSV} disabled={confirmed.length === 0}>
            <Icon name="download" size={14} /> Export CSV
          </Button>
        </div>
      </div>
    </>
  )
}
