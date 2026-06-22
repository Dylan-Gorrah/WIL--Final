import { C, F } from '../../theme'
import { fDate, statusColor, statusLabel } from '../../utils'
import Card from '../Card'
import Badge from '../Badge'
import SectionHeader from '../SectionHeader'
import Icon from '../Icon'

export default function ApplicationStatus({ app, justSubmitted }) {
  if (!app) return null

  const sc = statusColor(app.status)

  const steps = [
    { label: 'Application Submitted',  done: true,                                              date: fDate(app.submittedAt) },
    { label: 'Academic Verification',  done: app.status !== 'pending' },
    { label: 'Background Check',       done: app.backgroundChecked },
    {
      label: 'Final Decision',
      done: app.status === 'approved' || app.status === 'rejected',
      tag: app.status === 'approved' ? 'Approved' : app.status === 'rejected' ? 'Not Approved' : null,
      tagIcon: app.status === 'approved' ? 'checkCircle' : app.status === 'rejected' ? 'xCircle' : null,
      tagColor: app.status === 'approved' ? C.green : app.status === 'rejected' ? C.red : null,
    },
  ]

  return (
    <>
      {justSubmitted && (
        <div style={{ background: C.greenBg, border: `1px solid ${C.greenBd}`, borderRadius: 2, padding: '14px 18px', marginBottom: 20, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <Icon name="checkCircle" size={20} color={C.green} />
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: C.green }}>Application Submitted</div>
            <div style={{ fontSize: 13, color: '#166534', marginTop: 3 }}>You'll hear back within 2–3 business days.</div>
          </div>
        </div>
      )}

      {/* Summary card */}
      <Card style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 10, color: C.muted, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 3 }}>Ref</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{app.id.toUpperCase()}</div>
          </div>
          <Badge bg={sc.bg} color={sc.color} border={sc.border}>{statusLabel(app.status)}</Badge>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 32px', fontSize: 13, marginBottom: 16 }}>
          <div><span style={{ color: C.muted }}>Submitted: </span>{fDate(app.submittedAt)}</div>
          <div><span style={{ color: C.muted }}>Programme: </span>{app.programme}</div>
        </div>
        <div style={{ fontSize: 11, color: C.muted, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>Applied Modules</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {app.appliedModules.map(c => (
            <span key={c} style={{ padding: '4px 10px', background: C.bg, border: `1px solid ${C.border}`, borderRadius: 2, fontSize: 12 }}>{c}</span>
          ))}
        </div>
      </Card>

      {/* Progress tracker */}
      <Card style={{ marginBottom: 16 }}>
        <SectionHeader title="Application Progress" />
        {steps.map((s, i) => (
          <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: i < 3 ? 14 : 0, paddingBottom: i < 3 ? 14 : 0, borderBottom: i < 3 ? `1px solid ${C.border}` : 'none' }}>
            <div style={{ width: 20, height: 20, borderRadius: '50%', background: s.done ? C.gold : C.border, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
              {s.done && <Icon name="check" size={10} color={C.navy} />}
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: s.done ? C.text : C.muted }}>{s.label}</div>
              {s.date && <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{s.date}</div>}
              {s.tag && (
                <div style={{ fontSize: 12, marginTop: 2, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4, color: s.tagColor }}>
                  {s.tagIcon && <Icon name={s.tagIcon} size={12} color={s.tagColor} />}
                  {s.tag}
                </div>
              )}
            </div>
          </div>
        ))}
      </Card>

      {/* Admin message */}
      {app.responseMessage && (
        <Card style={{ borderLeft: `3px solid ${app.status === 'approved' ? C.gold : C.red}` }}>
          <SectionHeader title="Message from Admin" />
          <p style={{ fontSize: 14, color: C.text, margin: 0, lineHeight: 1.75 }}>{app.responseMessage}</p>
        </Card>
      )}
    </>
  )
}
