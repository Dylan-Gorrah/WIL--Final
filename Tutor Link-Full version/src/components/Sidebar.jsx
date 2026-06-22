import { C, F, SIDEBAR_WIDTH } from '../theme'
import Icon from './Icon'

function SidebarInner({ items, active, onSelect, role, name, onLogout, onClose }) {
  return (
    <div style={{
      width: SIDEBAR_WIDTH, minHeight: '100vh', background: C.card,
      display: 'flex', flexDirection: 'column',
      borderRight: `1px solid ${C.border}`,
    }}>
      <div style={{ padding: '20px', borderBottom: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <img src="/IMG/Rosebank+International+University.webp" alt="Rosebank" style={{ height: 40, objectFit: 'contain', borderRadius: 2 }} />
        {onClose && (
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: C.muted, cursor: 'pointer' }}>
            <Icon name="x" size={20} />
          </button>
        )}
      </div>

      <nav style={{ flex: 1, padding: '12px 0' }}>
        {items.map(item => (
          <button
            key={item.id}
            onClick={() => { onSelect(item.id); onClose?.() }}
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              width: '100%', padding: '11px 20px',
              background: active === item.id ? 'rgba(200,168,64,0.08)' : 'transparent',
              borderLeft: active === item.id ? `2px solid ${C.gold}` : '2px solid transparent',
              border: 'none',
              color: active === item.id ? C.gold : C.muted,
              fontSize: 13, fontFamily: F.b, fontWeight: 500,
              cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s',
            }}
          >
            <span style={{ fontSize: 16 }}>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div style={{ padding: '16px 20px', borderTop: `1px solid ${C.border}` }}>
        <div style={{ fontSize: 10, color: C.muted, fontFamily: F.b, marginBottom: 2, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{role}</div>
        <div style={{ fontSize: 13, color: C.text, fontFamily: F.b, fontWeight: 500, marginBottom: 12 }}>{name}</div>
        <button
          onClick={onLogout}
          style={{ background: 'transparent', color: C.muted, border: `1px solid ${C.border}`, borderRadius: 2, padding: '6px 14px', fontSize: 11, fontFamily: F.b, cursor: 'pointer' }}
        >
          Sign Out
        </button>
      </div>
    </div>
  )
}

export default function Sidebar({ items, active, onSelect, role, name, onLogout, isOpen, onClose, isMobile }) {
  if (isMobile) {
    return (
      <>
        {isOpen && <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 99 }} />}
        <div style={{
          position: 'fixed', left: isOpen ? 0 : -SIDEBAR_WIDTH, top: 0, bottom: 0,
          zIndex: 100, transition: 'left 0.25s ease',
        }}>
          <SidebarInner items={items} active={active} onSelect={onSelect} role={role} name={name} onLogout={onLogout} onClose={onClose} />
        </div>
      </>
    )
  }

  return (
    <div style={{ position: 'fixed', left: 0, top: 0, bottom: 0, zIndex: 100 }}>
      <SidebarInner items={items} active={active} onSelect={onSelect} role={role} name={name} onLogout={onLogout} />
    </div>
  )
}

export function MobileTopBar({ title, onMenu, onLogout }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', background: C.card, borderBottom: `1px solid ${C.border}` }}>
      <button onClick={onMenu} style={{ background: 'none', border: 'none', color: C.text, cursor: 'pointer', padding: 4 }}>
        <Icon name="layoutDashboard" size={22} />
      </button>
      <div style={{ fontSize: 14, fontWeight: 600, color: C.text, fontFamily: F.h }}>{title}</div>
      <button onClick={onLogout} style={{ background: 'none', border: 'none', color: C.muted, cursor: 'pointer', padding: 4, fontSize: 11, fontFamily: F.b }}>Sign Out</button>
    </div>
  )
}

export function PageWrapper({ children, isMobile }) {
  return (
    <div style={{ marginLeft: isMobile ? 0 : SIDEBAR_WIDTH, minHeight: '100vh', background: '#FAFAF8', padding: isMobile ? 20 : 36, fontFamily: F.b }}>
      {children}
    </div>
  )
}
