import { C, F } from '../theme'

export default function Select({ label, value, onChange, options, placeholder, required }) {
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
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{
          width: '100%', padding: '10px 12px',
          border: `1.5px solid ${C.border}`, borderRadius: 2,
          fontSize: 13, fontFamily: F.b, color: value ? C.text : C.muted,
          background: '#FAFAF8', outline: 'none', boxSizing: 'border-box',
        }}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  )
}
