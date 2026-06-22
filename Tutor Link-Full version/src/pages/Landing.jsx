import { useState } from 'react'
import { C, F } from '../theme'
import { useAuth } from '../context/AuthContext'
import Icon from '../components/Icon'
import Button from '../components/Button'
import Input from '../components/Input'
import Modal from '../components/Modal'

const PORTALS = [
  { id: 'applicant', icon: 'clipboard',     title: 'Apply to Tutor', desc: 'Upload results and apply to tutor the modules you excelled in.',            accent: C.navy },
  { id: 'tutor',     icon: 'graduationCap', title: 'Tutor Portal',   desc: 'Track sessions, upload attendance, and view earnings.',                     accent: C.gold },
  { id: 'admin',     icon: 'shield',        title: 'Admin Portal',   desc: 'Review applications, manage tutors, and configure settings.',                accent: C.gold },
]

const DEMO_HINTS = {
  tutor: { email: 'refiloe.matsau@tutor.rosebank.ac.za', password: 'refiloe123', hint: 'refiloe.matsau@tutor... / refiloe123' },
  admin: { email: 'admin@rosebank.ac.za',                password: 'admin123',   hint: 'admin@rosebank.ac.za / admin123' },
}

export default function Landing() {
  const { login, register, loading } = useAuth()
  const [activePortal, setActivePortal] = useState(null)
  const [mode, setMode] = useState('login')
  const [err, setErr] = useState('')

  const [email, setEmail] = useState('')
  const [pass, setPass]   = useState('')

  const [rName, setRName]   = useState('')
  const [rEmail, setREmail] = useState('')
  const [rStu, setRStu]     = useState('')
  const [rPass, setRPass]   = useState('')

  function openModal(id) {
    setActivePortal(id)
    setMode(id === 'applicant' ? 'register' : 'login')
    setErr('')
    setEmail('')
    setPass('')
  }

  function closeModal() {
    setActivePortal(null)
    setErr('')
  }

  async function handleLogin() {
    if (!email || !pass) { setErr('Please fill in your email and password.'); return }
    try {
      await login(email, pass, activePortal)
    } catch (e) {
      setErr(e.message)
    }
  }

  async function handleRegister() {
    if (!rName || !rEmail || !rStu || !rPass) { setErr('Please complete all fields.'); return }
    try {
      await register({ name: rName, email: rEmail, studentNumber: rStu, password: rPass })
    } catch (e) {
      setErr(e.message)
    }
  }

  const hint = DEMO_HINTS[activePortal]

  return (
    <div style={{ minHeight: '100vh', background: C.bg, fontFamily: F.b, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 15% 60%,rgba(200,168,64,0.06) 0%,transparent 55%),radial-gradient(ellipse at 85% 20%,rgba(10,35,66,0.04) 0%,transparent 50%)', pointerEvents: 'none' }} />

      {/* Header */}
      <div style={{ padding: '20px 52px', borderBottom: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', background: C.card }}>
        <img src="/IMG/Rosebank+International+University.webp" alt="Rosebank College TutorLink" style={{ height: 48, objectFit: 'contain', borderRadius: 2 }} />
      </div>

      {/* Hero */}
      <div style={{ textAlign: 'center', padding: '88px 48px 64px' }}>
        <div style={{ fontSize: 10, letterSpacing: '0.22em', color: C.gold, textTransform: 'uppercase', marginBottom: 20, fontWeight: 600 }}>
          Rosebank International University College
        </div>
        <h1 style={{ fontSize: 52, fontFamily: F.h, color: C.text, margin: '0 0 14px', lineHeight: 1.1, fontWeight: 600 }}>TutorLink</h1>
        <p style={{ fontSize: 15, color: C.muted, maxWidth: 500, margin: '0 auto', lineHeight: 1.8 }}>
          Tutor Management System — apply, verify, track, pay.
        </p>
      </div>

      {/* Portal cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20, maxWidth: 900, margin: '0 auto 80px', padding: '0 48px' }}>
        {PORTALS.map(p => (
          <div
            key={p.id}
            onClick={() => openModal(p.id)}
            style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 2, padding: 30, cursor: 'pointer', transition: 'all 0.2s', borderTop: `3px solid ${p.accent}`, boxShadow: '0 2px 8px rgba(10,35,66,0.04)' }}
            onMouseEnter={e => { e.currentTarget.style.background = C.bg; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(10,35,66,0.08)' }}
            onMouseLeave={e => { e.currentTarget.style.background = C.card; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(10,35,66,0.04)' }}
          >
            <div style={{ marginBottom: 16 }}><Icon name={p.icon} size={34} color={C.navy} /></div>
            <h3 style={{ fontSize: 20, color: C.text, fontFamily: F.h, margin: '0 0 10px', fontWeight: 600 }}>{p.title}</h3>
            <p style={{ fontSize: 13, color: C.muted, margin: '0 0 22px', lineHeight: 1.65 }}>{p.desc}</p>
            <div style={{ fontSize: 12, color: p.accent, fontWeight: 600, letterSpacing: '0.05em' }}>Enter Portal →</div>
          </div>
        ))}
      </div>

      {/* Auth Modal */}
      {activePortal && (
        <Modal
          title={mode === 'login' ? 'Sign In' : 'Create Account'}
          subtitle={PORTALS.find(p => p.id === activePortal)?.title}
          onClose={closeModal}
        >
          {err && (
            <div style={{ background: C.redBg, border: `1px solid ${C.redBd}`, borderRadius: 2, padding: '10px 14px', fontSize: 13, color: C.red, marginBottom: 16 }}>
              {err}
            </div>
          )}

          {mode === 'register' ? (
            <>
              <Input label="Full Name"      value={rName}  onChange={setRName}  placeholder="Your full name" required />
              <Input label="Email"          value={rEmail} onChange={setREmail} type="email" placeholder="you@student.rosebank.ac.za" required />
              <Input label="Student Number" value={rStu}   onChange={setRStu}   placeholder="ST10XXXXXX" required />
              <Input label="Password"       value={rPass}  onChange={setRPass}  type="password" required />
              <Button full onClick={handleRegister} disabled={loading}>{loading ? 'Creating account…' : 'Create Account'}</Button>
              {activePortal !== 'applicant' && (
                <div style={{ textAlign: 'center', fontSize: 12, color: C.muted, marginTop: 12 }}>
                  Have an account?{' '}
                  <button onClick={() => { setMode('login'); setErr('') }} style={{ background: 'none', border: 'none', color: C.gold, cursor: 'pointer', fontFamily: F.b, fontSize: 12 }}>Sign in</button>
                </div>
              )}
            </>
          ) : (
            <>
              <Input label="Email"    value={email} onChange={setEmail} type="email"    placeholder="your@email.com" />
              <Input label="Password" value={pass}  onChange={setPass}  type="password" placeholder="••••••••" />
              <Button full onClick={handleLogin} disabled={loading} style={{ marginBottom: 12 }}>{loading ? 'Signing in…' : 'Sign In'}</Button>

              {hint && (
                <div style={{ background: C.bg, borderRadius: 2, padding: '10px 14px', marginBottom: activePortal === 'applicant' ? 12 : 0 }}>
                  <div style={{ fontSize: 10, color: C.muted, marginBottom: 4, fontWeight: 600, letterSpacing: '0.06em' }}>DEMO CREDENTIALS</div>
                  <div style={{ fontSize: 11, color: C.muted, marginBottom: 8 }}>{hint.hint}</div>
                  <button
                    onClick={() => { setEmail(hint.email); setPass(hint.password) }}
                    style={{ background: 'none', border: `1px solid ${C.gold}`, color: C.gold, borderRadius: 2, padding: '5px 12px', fontSize: 11, cursor: 'pointer', fontFamily: F.b }}
                  >
                    Auto-fill Demo
                  </button>
                </div>
              )}

              {activePortal === 'applicant' && (
                <div style={{ textAlign: 'center', fontSize: 12, color: C.muted }}>
                  New student?{' '}
                  <button onClick={() => { setMode('register'); setErr('') }} style={{ background: 'none', border: 'none', color: C.gold, cursor: 'pointer', fontFamily: F.b, fontSize: 12 }}>Create an account</button>
                </div>
              )}
            </>
          )}
        </Modal>
      )}
    </div>
  )
}
