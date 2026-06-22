import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useAppState } from '../context/AppStateContext'
import useViewport from '../hooks/useViewport'
import Sidebar, { MobileTopBar, PageWrapper } from '../components/Sidebar'
import Icon from '../components/Icon'
import TutorDashboard from '../components/tutor/TutorDashboard'
import SessionsList from '../components/tutor/SessionsList'
import AttendanceUpload from '../components/tutor/AttendanceUpload'
import PayEarnings from '../components/tutor/PayEarnings'

const NAV = [
  { id: 'dashboard',  icon: <Icon name="layoutDashboard" size={16} />, label: 'Dashboard' },
  { id: 'sessions',   icon: <Icon name="calendar"        size={16} />, label: 'Sessions' },
  { id: 'attendance', icon: <Icon name="fileText"        size={16} />, label: 'Attendance' },
  { id: 'pay',        icon: <Icon name="dollarSign"      size={16} />, label: 'Pay & Earnings' },
]

export default function TutorPortal() {
  const { user, logout } = useAuth()
  const { tutors, settings, addSession, addAttendanceDoc } = useAppState()
  const { isMobile } = useViewport()

  const [view, setView]     = useState('dashboard')
  const [menuOpen, setMenuOpen] = useState(false)

  // Find the tutor record for the logged-in user, fall back to first demo tutor
  const tutor = tutors.find(t => t.email === user?.email) || tutors[0]

  // Local shadow state so UI updates immediately without re-fetching
  const [localSessions, setLocalSessions] = useState(tutor?.sessions || [])
  const [localDocs, setLocalDocs]         = useState(tutor?.attendanceDocs || [])

  function handleLogSession(session) {
    const newSession = { id: 's_' + Date.now(), confirmed: false, paid: false, ...session }
    setLocalSessions(prev => [newSession, ...prev])
    addSession(tutor.id, session)
  }

  function handleUpload(doc) {
    const newDoc = { id: 'd_' + Date.now(), uploadedAt: new Date().toISOString().split('T')[0], ...doc }
    setLocalDocs(prev => [...prev, newDoc])
    addAttendanceDoc(tutor.id, doc)
  }

  const localTutor = { ...tutor, sessions: localSessions, attendanceDocs: localDocs }

  if (!tutor) return null

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar
        items={NAV}
        active={view}
        onSelect={setView}
        role="Tutor"
        name={tutor.name}
        onLogout={logout}
        isMobile={isMobile}
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      <div style={{ flex: 1 }}>
        {isMobile && <MobileTopBar title="Tutor Portal" onMenu={() => setMenuOpen(true)} onLogout={logout} />}
        <PageWrapper isMobile={isMobile}>

          {view === 'dashboard' && (
            <TutorDashboard tutor={localTutor} settings={settings} />
          )}

          {view === 'sessions' && (
            <SessionsList tutor={localTutor} onLog={handleLogSession} />
          )}

          {view === 'attendance' && (
            <AttendanceUpload tutor={localTutor} onUpload={handleUpload} />
          )}

          {view === 'pay' && (
            <PayEarnings tutor={localTutor} settings={settings} />
          )}

        </PageWrapper>
      </div>
    </div>
  )
}
