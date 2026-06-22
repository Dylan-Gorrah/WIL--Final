import { C, F } from '../theme'

export default function SectionHeader({ title }) {
  return (
    <div style={{
      fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
      color: C.muted, marginBottom: 12, paddingBottom: 8,
      borderBottom: `1px solid ${C.border}`, fontFamily: F.b,
    }}>
      {title}
    </div>
  )
}
