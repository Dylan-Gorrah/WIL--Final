import { C, F } from '../theme'

export default function Input({ label, value, onChange, type = 'text', placeholder, required }) {
  return (
    <div style={{ marginBottom: 16 }}>
      {label && (
        <label style={{
          display: 'block', fontSize: 11, fontWeight: 600, letterSpacing: '0.06em',
          textTransform: 'uppercase', color: C.muted, marginBottom: 6, fontFamily: F.b,
        }}>
          {label}{required ? ' *' : ''}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: '100%', padding: '10px 12px',
          border: `1.5px solid ${C.border}`, borderRadius: 2,
          fontSize: 13, fontFamily: F.b, color: C.text,
          background: '#FAFAF8', outline: 'none', boxSizing: 'border-box',
        }}
      />
    </div>
  )
}
