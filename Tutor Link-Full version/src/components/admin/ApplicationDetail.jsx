import { C, F } from '../../theme'
import { mName, autoFlag, statusColor, statusLabel, fDate } from '../../utils'
import Card from '../Card'
import Badge from '../Badge'
import Button from '../Button'
import SectionHeader from '../SectionHeader'
import Icon from '../Icon'
import FlagBadge from './FlagBadge'
import DecisionPanel from './DecisionPanel'

export default function ApplicationDetail({ app, settings, onBack, onUpdateApp, onApproveTutor }) {
  const flag = autoFlag(app)
  const sc   = statusColor(app.status)

  function approve(message) {
    onUpdateApp(app.id, { status: 'approved', responseMessage: message, processedAt: new Date().toISOString().split('T')[0] })
    onApproveTutor(app)
    onBack()
  }

  function reject(message) {
    onUpdateApp(app.id, { status: 'rejected', responseMessage: message, processedAt: new Date().toISOString().split('T')[0] })
    onBack()
  }

  function markBgCheck() {
    onUpdateApp(app.id, { status: 'under_review', backgroundChecked: true })
  }

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', color: C.muted, cursor: 'pointer', fontSize: 13, fontFamily: F.b }}>← Back</button>
        <span style={{ color: C.border }}>/</span>
        <span style={{ fontSize: 13, color: C.text }}>{app.name}</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24 }}>
        <div>
          {/* Info */}
          <Card style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
              <div>
                <h2 style={{ fontSize: 28, fontFamily: F.h, margin: '0 0 3px', color: C.text }}>{app.name}</h2>
                <div style={{ fontSize: 13, color: C.muted }}>{app.email}</div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <FlagBadge flag={flag} />
                <Badge bg={sc.bg} color={sc.color} border={sc.border}>{statusLabel(app.status)}</Badge>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 24px', fontSize: 13, marginBottom: 16 }}>
              <div><span style={{ color: C.muted }}>Student No: </span>{app.studentNumber}</div>
              <div><span style={{ color: C.muted }}>Submitted: </span>{fDate(app.submittedAt)}</div>
              <div style={{ gridColumn: '1/-1' }}><span style={{ color: C.muted }}>Programme: </span>{app.programme}</div>
            </div>
            <SectionHeader title="Applied Modules" />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {app.appliedModules.map(c => (
                <span key={c} style={{ padding: '5px 11px', background: '#FAFAF8', border: `1px solid ${C.border}`, borderRadius: 2, fontSize: 12 }}>
                  <b>{c}</b> — {mName(c)}
                </span>
              ))}
            </div>
          </Card>

          {/* Academic record */}
          <Card style={{ marginBottom: 20 }}>
            <SectionHeader title="Academic Record — 75%+ Required" />
            {app.reportModules.map((m, i) => {
              const applied = app.appliedModules.includes(m.code)
              const pass    = m.mark >= 75
              return (
                <div key={m.code} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i < app.reportModules.length - 1 ? `1px solid ${C.border}` : 'none' }}>
                  <div style={{ flex: 1 }}>
                    <span style={{ fontSize: 13, color: applied ? C.text : C.muted, fontWeight: applied ? 600 : 400 }}>{m.code}</span>
                    <span style={{ fontSize: 12, color: C.muted, marginLeft: 8 }}>{mName(m.code)}</span>
                    {applied && (
                      <span style={{ fontSize: 9, background: '#EFF6FF', color: '#1D4ED8', border: '1px solid #BFDBFE', borderRadius: 2, padding: '1px 6px', marginLeft: 8, fontWeight: 600, letterSpacing: '0.04em' }}>APPLIED</span>
                    )}
                  </div>
                  <div style={{ width: 130, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ flex: 1, height: 5, background: C.border, borderRadius: 99 }}>
                      <div style={{ width: `${m.mark}%`, height: '100%', background: m.mark >= 75 ? C.green : m.mark >= 50 ? C.amber : C.red, borderRadius: 99 }} />
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 700, color: m.mark >= 75 ? C.green : m.mark >= 50 ? C.amber : C.red, minWidth: 34, textAlign: 'right' }}>{m.mark}%</span>
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: m.result === 'PD' ? C.green : m.result === 'P' ? C.amber : C.red, minWidth: 22 }}>{m.result}</div>
                  {applied && (
                    <div>{pass ? <Icon name="checkCircle" size={16} color={C.green} /> : <Icon name="xCircle" size={16} color={C.red} />}</div>
                  )}
                </div>
              )
            })}
          </Card>

          {/* Background check */}
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 2 }}>Background Check</div>
                <div style={{ fontSize: 12, color: C.muted }}>Mark complete when verified</div>
              </div>
              {app.backgroundChecked
                ? <Badge color={C.green} bg={C.greenBg} border={C.greenBd}><Icon name="check" size={11} color={C.green} /> Done</Badge>
                : <Button small onClick={markBgCheck}>Mark done</Button>}
            </div>
          </Card>
        </div>

        {/* Decision panel */}
        <DecisionPanel app={app} settings={settings} onApprove={approve} onReject={reject} />
      </div>
    </>
  )
}
