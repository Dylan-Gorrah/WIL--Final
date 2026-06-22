import { useState } from 'react'
import { C, F } from '../theme'
import { useAuth } from '../context/AuthContext'
import { useAppState } from '../context/AppStateContext'
import useViewport from '../hooks/useViewport'
import StepIndicator from '../components/applicant/StepIndicator'
import UploadResultsStep from '../components/applicant/UploadResultsStep'
import SelectModulesStep from '../components/applicant/SelectModulesStep'
import ConfirmSubmitStep from '../components/applicant/ConfirmSubmitStep'
import ApplicationStatus from '../components/applicant/ApplicationStatus'
import Button from '../components/Button'

export default function ApplicantPortal() {
  const { user, logout } = useAuth()
  const { getApplicationForUser, addApplication } = useAppState()
  const { isMobile } = useViewport()

  const [tab, setTab] = useState('apply')
  const [step, setStep] = useState(1)
  const [uploaded, setUploaded] = useState(false)
  const [selectedModules, setSelectedModules] = useState([])
  const [justSubmitted, setJustSubmitted] = useState(false)

  const app = getApplicationForUser(user?.email)

  function toggleModule(code) {
    setSelectedModules(prev => prev.includes(code) ? prev.filter(c => c !== code) : [...prev, code])
  }

  function submit() {
    addApplication(user, { appliedModules: selectedModules })
    setJustSubmitted(true)
    setTab('status')
  }

  return (
    <div style={{ minHeight: '100vh', background: '#FAFAF8', fontFamily: F.b }}>
      {/* Top nav */}
      <div style={{ background: '#FFFFFF', padding: isMobile ? '12px 16px' : '16px 36px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${C.border}` }}>
        <img src="/IMG/Rosebank+International+University.webp" alt="Rosebank" style={{ height: isMobile ? 32 : 36, objectFit: 'contain', borderRadius: 2 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {!isMobile && <span style={{ fontSize: 13, color: C.muted }}>{user?.name}</span>}
          <Button variant="outline" small onClick={logout}>Sign Out</Button>
        </div>
      </div>

      <div style={{ maxWidth: 660, margin: '0 auto', padding: isMobile ? '24px 16px' : '44px 24px' }}>
        {/* Tabs */}
        <div style={{ display: 'flex', marginBottom: 32, borderBottom: `1px solid ${C.border}` }}>
          {[
            { id: 'apply',  label: app ? 'Application' : 'Apply Now' },
            { id: 'status', label: 'Status', disabled: !app && !justSubmitted },
          ].map(t => (
            <button
              key={t.id}
              onClick={() => !t.disabled && setTab(t.id)}
              style={{
                padding: '12px 24px', background: 'none', border: 'none',
                borderBottom: tab === t.id ? `2px solid ${C.gold}` : '2px solid transparent',
                color: tab === t.id ? C.text : C.muted,
                fontSize: 13, fontWeight: tab === t.id ? 600 : 400,
                cursor: t.disabled ? 'not-allowed' : 'pointer',
                opacity: t.disabled ? 0.38 : 1,
                fontFamily: F.b, marginBottom: -1,
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Apply tab */}
        {tab === 'apply' && !app && (
          <>
            <div style={{ marginBottom: 28 }}>
              <h2 style={{ fontSize: 32, fontFamily: F.h, margin: '0 0 6px', color: C.text }}>Apply to Tutor</h2>
              <p style={{ fontSize: 14, color: C.muted, margin: 0 }}>Need <strong>75%+</strong> in any module you want to tutor.</p>
            </div>
            <StepIndicator current={step} />
            {step === 1 && <UploadResultsStep uploaded={uploaded} onUploaded={setUploaded} onNext={() => setStep(2)} />}
            {step === 2 && <SelectModulesStep selected={selectedModules} onToggle={toggleModule} onBack={() => setStep(1)} onNext={() => setStep(3)} isMobile={isMobile} />}
            {step === 3 && <ConfirmSubmitStep user={user} selectedModules={selectedModules} onBack={() => setStep(2)} onSubmit={submit} isMobile={isMobile} />}
          </>
        )}

        {/* Already submitted — show a note on apply tab */}
        {tab === 'apply' && app && (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <div style={{ fontSize: 14, color: C.muted, marginBottom: 16 }}>You already have an application on file.</div>
            <Button onClick={() => setTab('status')}>View Status →</Button>
          </div>
        )}

        {/* Status tab */}
        {tab === 'status' && (
          <>
            <h2 style={{ fontSize: 32, fontFamily: F.h, margin: '0 0 24px', color: C.text }}>Status</h2>
            <ApplicationStatus app={app} justSubmitted={justSubmitted} />
          </>
        )}
      </div>
    </div>
  )
}
