import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useAppState } from '../context/AppStateContext'
import useViewport from '../hooks/useViewport'
import Sidebar, { MobileTopBar, PageWrapper } from '../components/Sidebar'
import Icon from '../components/Icon'
import AdminDashboard from '../components/admin/AdminDashboard'
import ApplicationsList from '../components/admin/ApplicationsList'
import ApplicationDetail from '../components/admin/ApplicationDetail'
import TutorsList from '../components/admin/TutorsList'
import TutorDetail from '../components/admin/TutorDetail'
import AdminSettings from '../components/admin/AdminSettings'

const NAV = [
  { id: 'dashboard',    icon: <Icon name="layoutDashboard" size={16} />, label: 'Dashboard' },
  { id: 'applications', icon: <Icon name="clipboardList"   size={16} />, label: 'Applications' },
  { id: 'tutors',       icon: <Icon name="users"           size={16} />, label: 'Tutors' },
  { id: 'settings',     icon: <Icon name="settings"        size={16} />, label: 'Settings' },
]

export default function AdminPortal() {
  const { user, logout } = useAuth()
  const {
    applications, tutors, settings,
    updateApplication, approveTutor,
    addSession, confirmSession, markTutorPaid,
    updateSettings,
  } = useAppState()
  const { isMobile } = useViewport()

  const [view, setView]         = useState('dashboard')
  const [selApp, setSelApp]     = useState(null)
  const [selTutor, setSelTutor] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)

  function navigate(v) {
    setView(v)
    setSelApp(null)
    setSelTutor(null)
  }

  function openApp(app, forceView) {
    if (forceView === 'list') { setView('applications'); setSelApp(null); return }
    setSelApp(app)
    setView('app-detail')
  }

  function handleUpdateApp(id, updates) {
    updateApplication(id, updates)
    if (selApp?.id === id) setSelApp(prev => ({ ...prev, ...updates }))
  }

  function handleApproveTutor(app) {
    const demoUser = { password: 'tutor123' }
    approveTutor(app, demoUser.password)
  }

  function handleAddSession(tutorId, session) {
    addSession(tutorId, session)
    setSelTutor(prev => prev ? { ...prev, sessions: [...prev.sessions, { id: 's_' + Date.now(), confirmed: false, paid: false, ...session }] } : prev)
  }

  function handleConfirmSession(tutorId, sessionId) {
    confirmSession(tutorId, sessionId)
    setSelTutor(prev => prev ? { ...prev, sessions: prev.sessions.map(s => s.id === sessionId ? { ...s, confirmed: true } : s) } : prev)
  }

  function handleMarkPaid(tutorId) {
    markTutorPaid(tutorId)
    setSelTutor(prev => prev ? { ...prev, paid: true, sessions: prev.sessions.map(s => s.confirmed ? { ...s, paid: true } : s) } : prev)
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar
        items={NAV}
        active={view === 'app-detail' ? 'applications' : view === 'tutor-detail' ? 'tutors' : view}
        onSelect={navigate}
        role="Administrator"
        name={user?.name}
        onLogout={logout}
        isMobile={isMobile}
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      <div style={{ flex: 1 }}>
        {isMobile && <MobileTopBar title="Admin" onMenu={() => setMenuOpen(true)} onLogout={logout} />}
        <PageWrapper isMobile={isMobile}>

          {view === 'dashboard' && (
            <AdminDashboard
              applications={applications}
              tutors={tutors}
              settings={settings}
              onViewApp={openApp}
            />
          )}

          {view === 'applications' && !selApp && (
            <ApplicationsList applications={applications} onSelect={app => openApp(app)} />
          )}

          {view === 'app-detail' && selApp && (
            <ApplicationDetail
              app={selApp}
              settings={settings}
              onBack={() => { setSelApp(null); setView('applications') }}
              onUpdateApp={handleUpdateApp}
              onApproveTutor={handleApproveTutor}
            />
          )}

          {view === 'tutors' && !selTutor && (
            <TutorsList tutors={tutors} settings={settings} onSelect={t => { setSelTutor(t); setView('tutor-detail') }} />
          )}

          {view === 'tutor-detail' && selTutor && (
            <TutorDetail
              tutor={selTutor}
              settings={settings}
              onBack={() => { setSelTutor(null); setView('tutors') }}
              onAddSession={handleAddSession}
              onConfirmSession={handleConfirmSession}
              onMarkPaid={handleMarkPaid}
            />
          )}

          {view === 'settings' && (
            <AdminSettings settings={settings} onUpdateSettings={updateSettings} />
          )}

        </PageWrapper>
      </div>
    </div>
  )
}
