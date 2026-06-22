import { useState } from 'react'
import { C, F } from '../../theme'
import { autoFlag, statusColor, statusLabel, fDate } from '../../utils'
import Card from '../Card'
import Badge from '../Badge'
import Button from '../Button'
import SectionHeader from '../SectionHeader'
import Icon from '../Icon'

export default function DecisionPanel({ app, settings, onApprove, onReject }) {
  const [respType, setRespType] = useState('predefined')
  const [selPred, setSelPred]   = useState('')
  const [custom, setCustom]     = useState('')

  const flag = autoFlag(app)
  const sc   = statusColor(app.status)

  function getMessage() {
    if (respType === 'predefined') {
      return settings.predefinedResponses.find(r => r.id.toString() === selPred)?.text || ''
    }
    return custom
  }

  const canDecide = app.status !== 'approved' && app.status !== 'rejected'
  const hasMessage = !!getMessage().trim()

  return (
    <Card style={{ position: 'sticky', top: 24 }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 4 }}>Decision Panel</div>
      <div style={{ fontSize: 12, color: C.muted, marginBottom: 16, paddingBottom: 14, borderBottom: `1px solid ${C.border}` }}>
        Academic flag:{' '}
        <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          {flag === 'pass'
            ? <><Icon name="checkCircle" size={12} color={C.green} /> Eligible</>
            : <><Icon name="xCircle" size={12} color={C.red} /> Ineligible</>}
        </strong>
        <br />
        Background:{' '}
        <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          {app.backgroundChecked
            ? <><Icon name="checkCircle" size={12} color={C.green} /> Complete</>
            : <><Icon name="loader" size={12} color={C.amber} /> Pending</>}
        </strong>
      </div>

      {canDecide ? (
        <>
          <SectionHeader title="Response Message" />

          <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
            {['predefined', 'custom'].map(t => (
              <button
                key={t}
                onClick={() => setRespType(t)}
                style={{ flex: 1, padding: '8px', borderRadius: 2, border: `1.5px solid ${respType === t ? C.gold : C.border}`, background: respType === t ? 'rgba(200,168,64,0.08)' : 'transparent', fontSize: 12, cursor: 'pointer', fontFamily: F.b, color: C.text, textTransform: 'capitalize' }}
              >
                {t}
              </button>
            ))}
          </div>

          {respType === 'predefined' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
              {settings.predefinedResponses.map(r => (
                <div
                  key={r.id}
                  onClick={() => setSelPred(r.id.toString())}
                  style={{ padding: '10px 12px', border: `1.5px solid ${selPred === r.id.toString() ? C.gold : C.border}`, borderRadius: 2, cursor: 'pointer', transition: 'all 0.15s', background: selPred === r.id.toString() ? 'rgba(200,168,64,0.06)' : 'transparent' }}
                >
                  <div style={{ fontSize: 12, fontWeight: 600, color: C.text, marginBottom: 2 }}>{r.label}</div>
                  <div style={{ fontSize: 11, color: C.muted, lineHeight: 1.5 }}>{r.text.slice(0, 90)}…</div>
                </div>
              ))}
            </div>
          ) : (
            <textarea
              value={custom}
              onChange={e => setCustom(e.target.value)}
              placeholder="Type a personal response…"
              style={{ width: '100%', height: 96, padding: '10px 12px', border: `1.5px solid ${C.border}`, borderRadius: 2, fontSize: 12, fontFamily: F.b, color: C.text, resize: 'vertical', outline: 'none', boxSizing: 'border-box', marginBottom: 16 }}
            />
          )}

          <div style={{ display: 'flex', gap: 8 }}>
            <Button onClick={() => onApprove(getMessage())} disabled={!hasMessage} style={{ flex: 1 }}>
              <Icon name="check" size={14} /> Approve
            </Button>
            <Button onClick={() => onReject(getMessage())} disabled={!hasMessage} variant="danger" style={{ flex: 1 }}>
              <Icon name="x" size={14} /> Reject
            </Button>
          </div>
        </>
      ) : (
        <div style={{ padding: '16px', background: '#FAFAF8', borderRadius: 2, textAlign: 'center' }}>
          <Badge bg={sc.bg} color={sc.color} border={sc.border}>{statusLabel(app.status)}</Badge>
          {app.processedAt && <div style={{ fontSize: 12, color: C.muted, marginTop: 8 }}>Processed {fDate(app.processedAt)}</div>}
          {app.responseMessage && <p style={{ fontSize: 12, color: C.muted, marginTop: 10, lineHeight: 1.65, textAlign: 'left' }}>{app.responseMessage}</p>}
        </div>
      )}
    </Card>
  )
}
