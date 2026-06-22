import { useState } from 'react'
import { C, F } from '../../theme'
import { mName, fDate } from '../../utils'
import Card from '../Card'
import Badge from '../Badge'
import Button from '../Button'
import Icon from '../Icon'
import LogSessionModal from './LogSessionModal'

export default function SessionsList({ tutor, onLog }) {
  const [showModal, setShowModal] = useState(false)

  function handleLog(session) {
    onLog(session)
  }

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 36, fontFamily: F.h, margin: '0 0 4px', color: C.text }}>Sessions</h1>
          <p style={{ fontSize: 13, color: C.muted, margin: 0 }}>{tutor.sessions.length} total</p>
        </div>
        <Button onClick={() => setShowModal(true)}>
          <Icon name="plus" size={14} /> Log Session
        </Button>
      </div>

      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr 1fr', padding: '10px 20px', background: '#FAFAF8', borderBottom: `1px solid ${C.border}` }}>
          {['Date', 'Module', 'Students', 'Status'].map(h => (
            <div key={h} style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.muted }}>{h}</div>
          ))}
        </div>

        {tutor.sessions.slice().reverse().map((s, i) => (
          <div key={s.id} style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr 1fr', padding: '13px 20px', borderBottom: i < tutor.sessions.length - 1 ? `1px solid ${C.border}` : 'none', alignItems: 'center' }}>
            <div style={{ fontSize: 13, color: C.text }}>{fDate(s.date)}</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: C.text }}>{mName(s.module)}</div>
              <div style={{ fontSize: 11, color: C.muted }}>{s.module}</div>
            </div>
            <div style={{ fontSize: 13, color: C.text }}>{s.students}</div>
            <Badge {...(s.confirmed ? { color: C.green, bg: C.greenBg, border: C.greenBd } : { color: C.amber, bg: C.amberBg, border: C.amberBd })}>
              {s.confirmed ? 'Confirmed' : 'Pending'}
            </Badge>
          </div>
        ))}

        {tutor.sessions.length === 0 && (
          <div style={{ padding: '48px', textAlign: 'center', color: C.muted, fontSize: 13 }}>
            No sessions yet. Click <strong>Log Session</strong> to add your first one.
          </div>
        )}
      </Card>

      {showModal && (
        <LogSessionModal tutor={tutor} onLog={handleLog} onClose={() => setShowModal(false)} />
      )}
    </>
  )
}
