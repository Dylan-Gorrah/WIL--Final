import { C, F } from '../theme'

export default function StatCard({ icon, label, value, color }) {
  return (
    <div style={{
      background: C.card,
      border: `1px solid ${C.border}`,
      borderRadius: 2,
      padding: '20px 24px',
      borderLeft: `3px solid ${color || C.gold}`,
    }}>
      <div style={{ fontSize: 24, marginBottom: 6 }}>{icon}</div>
      <div style={{ fontSize: 28, fontWeight: 700, color: C.text, fontFamily: F.h }}>{value}</div>
      <div style={{ fontSize: 12, color: C.muted, fontFamily: F.b, marginTop: 2 }}>{label}</div>
    </div>
  )
}
