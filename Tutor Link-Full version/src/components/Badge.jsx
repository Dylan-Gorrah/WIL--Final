import { F } from '../theme'

export default function Badge({ color, bg, border, children }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '3px 10px', borderRadius: 2,
      fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase',
      background: bg, color, border: `1px solid ${border}`,
      fontFamily: F.b,
    }}>
      {children}
    </span>
  )
}
