// Holds all mutable application state — applications, tutors, settings.
// Components read and write through the functions exported here.
// When Supabase is connected, these functions become async calls to the service layer.

import { createContext, useContext, useState } from 'react'
import { DEMO_APPS, DEMO_TUTORS, DEMO_SETTINGS } from '../data/demo'

const AppStateContext = createContext(null)

export function AppStateProvider({ children }) {
  const [applications, setApplications] = useState(DEMO_APPS)
  const [tutors, setTutors] = useState(DEMO_TUTORS)
  const [settings, setSettings] = useState(DEMO_SETTINGS)

  function updateApplication(id, updates) {
    setApplications(prev => prev.map(a => a.id === id ? { ...a, ...updates } : a))
  }

  function addApplication(user, data) {
    const newApp = {
      id: 'app_' + Date.now(),
      name: user.name,
      email: user.email,
      studentNumber: user.studentNumber,
      programme: user.programme || 'Diploma in IT — Software Development',
      appliedModules: data.appliedModules,
      reportModules: DEMO_APPS[0].reportModules,
      submittedAt: new Date().toISOString().split('T')[0],
      status: 'pending',
      backgroundChecked: false,
      responseMessage: '',
      processedAt: null,
    }
    setApplications(prev => [...prev, newApp])
    return newApp
  }

  function approveTutor(app, userPassword) {
    const tutorEmail = app.email.includes('@student.')
      ? app.email.replace('@student.', '@tutor.')
      : app.email
    const newTutor = {
      id: 'tutor_' + Date.now(),
      name: app.name,
      studentNumber: app.studentNumber,
      email: tutorEmail,
      password: userPassword || 'tutor123',
      modules: app.appliedModules,
      approvedAt: new Date().toISOString().split('T')[0],
      paid: false,
      sessions: [],
      attendanceDocs: [],
    }
    setTutors(prev => [...prev, newTutor])
    return newTutor
  }

  function addSession(tutorId, session) {
    setTutors(prev => prev.map(t =>
      t.id === tutorId
        ? { ...t, sessions: [...t.sessions, { id: 's_' + Date.now(), confirmed: false, paid: false, ...session }] }
        : t
    ))
  }

  function confirmSession(tutorId, sessionId) {
    setTutors(prev => prev.map(t =>
      t.id === tutorId
        ? { ...t, sessions: t.sessions.map(s => s.id === sessionId ? { ...s, confirmed: true } : s) }
        : t
    ))
  }

  function markTutorPaid(tutorId) {
    setTutors(prev => prev.map(t =>
      t.id === tutorId
        ? { ...t, paid: true, sessions: t.sessions.map(s => s.confirmed ? { ...s, paid: true } : s) }
        : t
    ))
  }

  function addAttendanceDoc(tutorId, doc) {
    setTutors(prev => prev.map(t =>
      t.id === tutorId
        ? { ...t, attendanceDocs: [...t.attendanceDocs, { id: 'd_' + Date.now(), uploadedAt: new Date().toISOString().split('T')[0], ...doc }] }
        : t
    ))
  }

  function updateSettings(updates) {
    setSettings(prev => ({ ...prev, ...updates }))
  }

  function getTutorForUser(email) {
    return tutors.find(t => t.email === email) || null
  }

  function getApplicationForUser(email) {
    return applications.find(a => a.email === email) || null
  }

  return (
    <AppStateContext.Provider value={{
      applications, tutors, settings,
      updateApplication, addApplication,
      approveTutor, addSession, confirmSession, markTutorPaid,
      addAttendanceDoc, updateSettings,
      getTutorForUser, getApplicationForUser,
    }}>
      {children}
    </AppStateContext.Provider>
  )
}

export function useAppState() {
  return useContext(AppStateContext)
}
