import { C, F } from '../../theme'
import Icon from '../Icon'

const STEPS = ['Upload Results', 'Choose Modules', 'Confirm']

export default function StepIndicator({ current }) {
  return (
    <div style={{ display: 'flex', marginBottom: 32 }}>
      {STEPS.map((label, i) => {
        const n = i + 1
        const done = current > n
        const active = current === n
        return (
          <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
            <div style={{
              width: 28, height: 28, borderRadius: '50%',
              background: done ? C.gold : active ? C.navy : C.border,
              color: done ? C.navy : active ? C.gold : C.muted,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 12, fontWeight: 700,
              border: active ? `2px solid ${C.gold}` : '2px solid transparent',
              zIndex: 1, position: 'relative',
            }}>
              {done ? <Icon name="check" size={12} color={C.navy} /> : n}
            </div>
            <div style={{ fontSize: 11, color: active ? C.text : C.muted, marginTop: 6, textAlign: 'center', fontWeight: active ? 600 : 400, fontFamily: F.b }}>
              {label}
            </div>
            {i < 2 && (
              <div style={{ position: 'absolute', top: 13, left: '50%', right: '-50%', height: 1, background: C.border, zIndex: 0 }} />
            )}
          </div>
        )
      })}
    </div>
  )
}
