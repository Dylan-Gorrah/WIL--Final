import { C, F } from '../theme'

const VARIANTS = {
  primary: { background: C.gold,  color: C.navy,  border: 'none' },
  outline: { background: 'transparent', color: C.text, border: `1.5px solid ${C.border}` },
  danger:  { background: C.red,   color: '#fff',  border: 'none' },
  ghost:   { background: 'transparent', color: C.muted, border: 'none' },
  dark:    { background: C.mid,   color: C.gold,  border: 'none' },
}

export default function Button({ children, onClick, variant = 'primary', small, disabled, full, style: ex }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
        padding: small ? '7px 14px' : '10px 22px',
        borderRadius: 2,
        fontSize: small ? 12 : 13,
        fontWeight: 600,
        letterSpacing: '0.04em',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'all 0.15s',
        fontFamily: F.b,
        width: full ? '100%' : 'auto',
        ...VARIANTS[variant],
        ...ex,
      }}
    >
      {children}
    </button>
  )
}
