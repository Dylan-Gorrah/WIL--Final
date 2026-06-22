import { C, F } from '../theme'
import Icon from './Icon'

export default function Modal({ title, subtitle, onClose, children, width = 440 }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.72)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20 }}>
      <div style={{
        background: C.card, borderRadius: 2, width: '100%', maxWidth: width,
        padding: 36, position: 'relative',
        boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
        maxHeight: '90vh', overflowY: 'auto',
      }}>
        <button
          onClick={onClose}
          style={{ position: 'absolute', top: 14, right: 14, background: 'none', border: 'none', cursor: 'pointer', color: C.muted }}
        >
          <Icon name="x" size={18} />
        </button>

        {(title || subtitle) && (
          <div style={{ marginBottom: 24 }}>
            {subtitle && <div style={{ fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.muted, marginBottom: 4 }}>{subtitle}</div>}
            {title && <h2 style={{ fontSize: 28, fontFamily: F.h, margin: 0, color: C.text }}>{title}</h2>}
          </div>
        )}

        {children}
      </div>
    </div>
  )
}
