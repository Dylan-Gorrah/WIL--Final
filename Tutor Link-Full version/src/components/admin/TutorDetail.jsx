import { useState } from 'react'
import { C, F } from '../../theme'
import { mName, fDate } from '../../utils'
import Card from '../Card'
import Badge from '../Badge'
import Button from '../Button'
import SectionHeader from '../SectionHeader'
import Icon from '../Icon'
import AddSessionModal from './AddSessionModal'

export default function TutorDetail({ tutor, settings, onBack, onAddSession, onConfirmSession, onMarkPaid }) {
  const [showAddSession, setShowAddSession] = useState(false)

  const confirmed = tutor.sessions.filter(s => s.confirmed && !s.paid)
  const pending   = tutor.sessions.filter(s => !s.confirmed)
  const total     = confirmed.length * settings.ratePerSession

  function handleAddSession(tutorId, session) {
    onAddSession(tutorId, session)
  }

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', color: C.muted, cursor: 'pointer', fontSize: 13, fontFamily: F.b }}>← Back</button>
        <span style={{ color: C.border }}>/</span>
        <span style={{ fontSize: 13, color: C.text }}>{tutor.name}</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 24 }}>
        <div>
          {/* Info */}
          <Card style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <div>
                <h2 style={{ fontSize: 26, fontFamily: F.h, margin: '0 0 3px', color: C.text }}>{tutor.name}</h2>
                <div style={{ fontSize: 13, color: C.muted }}>{tutor.studentNumber} · {tutor.email}</div>
              </div>
              <Badge color={C.green} bg={C.greenBg} border={C.greenBd}>Active</Badge>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {tutor.modules.map(c => (
                <span key={c} style={{ padding: '4px 10px', background: '#FAFAF8', border: `1px solid ${C.border}`, borderRadius: 2, fontSize: 12 }}>
                  {c} — {mName(c)}
                </span>
              ))}
            </div>
          </Card>

          {/* Sessions */}
          <Card style={{ padding: 0, overflow: 'hidden', marginBottom: 20 }}>
            <div style={{ padding: '10px 16px', background: '#FAFAF8', borderBottom: `1px solid ${C.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.muted }}>Sessions</div>
              <Button small onClick={() => setShowAddSession(true)}>
                <Icon name="plus" size={13} /> Add Session
              </Button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr 1fr 1fr', padding: '8px 16px', background: '#FAFAF8', borderBottom: `1px solid ${C.border}` }}>
              {['Date', 'Module', 'Students', 'Status', 'Action'].map(h => (
                <div key={h} style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: C.muted }}>{h}</div>
              ))}
            </div>
            {tutor.sessions.map((s, i) => (
              <div key={s.id} style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr 1fr 1fr', padding: '10px 16px', borderBottom: i < tutor.sessions.length - 1 ? `1px solid ${C.border}` : 'none', alignItems: 'center' }}>
                <div style={{ fontSize: 13, color: C.text }}>{fDate(s.date)}</div>
                <div style={{ fontSize: 12, color: C.muted }}>{mName(s.module)}</div>
                <div style={{ fontSize: 13, color: C.text }}>{s.students}</div>
                <Badge {...(s.confirmed ? { color: C.green, bg: C.greenBg, border: C.greenBd } : { color: C.amber, bg: C.amberBg, border: C.amberBd })}>
                  {s.confirmed ? 'Confirmed' : 'Pending'}
                </Badge>
                <div>
                  {!s.confirmed && (
                    <Button small variant="outline" onClick={() => onConfirmSession(tutor.id, s.id)}>Confirm</Button>
                  )}
                </div>
              </div>
            ))}
            {tutor.sessions.length === 0 && (
              <div style={{ padding: '24px', textAlign: 'center', color: C.muted, fontSize: 13 }}>No sessions yet</div>
            )}
          </Card>

          {/* Attendance docs */}
          <div style={{ marginBottom: 8 }}><SectionHeader title="Attendance Documents" /></div>
          {tutor.attendanceDocs.map(d => (
            <div key={d.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 16px', background: '#FFFFFF', border: `1px solid ${C.border}`, borderRadius: 2, marginBottom: 8 }}>
              <Icon name="fileText" size={20} color={C.muted} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: C.text }}>{d.name}</div>
                <div style={{ fontSize: 11, color: C.muted }}>{d.module} · Uploaded {fDate(d.uploadedAt)}</div>
              </div>
              <Button variant="outline" small>View</Button>
            </div>
          ))}
          {tutor.attendanceDocs.length === 0 && (
            <div style={{ fontSize: 13, color: C.muted }}>No documents uploaded yet</div>
          )}
        </div>

        {/* Pay summary */}
        <div>
          <Card style={{ marginBottom: 14 }}>
            <SectionHeader title="Pay Summary" />
            <div style={{ fontSize: 38, fontFamily: F.h, color: C.gold, marginBottom: 4 }}>R{total}</div>
            <div style={{ fontSize: 12, color: C.muted, marginBottom: 16, paddingBottom: 14, borderBottom: `1px solid ${C.border}` }}>
              {confirmed.length} confirmed sessions @ R{settings.ratePerSession}/session
            </div>
            {[
              ['Sessions',  tutor.sessions.length,  ''],
              ['Confirmed', confirmed.length,         C.green],
              ['Pending',   pending.length,           C.amber],
              ['Rate',      `R${settings.ratePerSession}`, ''],
            ].map(([k, v, c]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
                <span style={{ color: C.muted }}>{k}</span>
                <span style={{ fontWeight: 600, color: c || C.text }}>{v}</span>
              </div>
            ))}
          </Card>

          {tutor.paid ? (
            <div style={{ background: C.greenBg, border: `1px solid ${C.greenBd}`, borderRadius: 2, padding: '12px 16px', fontSize: 13, color: C.green, textAlign: 'center', fontWeight: 600 }}>
              ✓ Paid
            </div>
          ) : (
            <Button full onClick={() => onMarkPaid(tutor.id)} style={{ marginBottom: 8 }}>Mark as Paid</Button>
          )}
        </div>
      </div>

      {showAddSession && (
        <AddSessionModal tutor={tutor} onAdd={handleAddSession} onClose={() => setShowAddSession(false)} />
      )}
    </>
  )
}
