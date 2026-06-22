import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { AppStateProvider } from './context/AppStateContext'
import Landing from './pages/Landing'
import ApplicantPortal from './pages/ApplicantPortal'
import AdminPortal from './pages/AdminPortal'
import TutorPortal from './pages/TutorPortal'

function ProtectedRoute({ children, requiredRole }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/" replace />
  if (requiredRole && user.role !== requiredRole) return <Navigate to="/" replace />
  return children
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />

      <Route path="/apply" element={
        <ProtectedRoute requiredRole="applicant">
          <ApplicantPortal />
        </ProtectedRoute>
      } />

      <Route path="/admin" element={
        <ProtectedRoute requiredRole="admin">
          <AdminPortal />
        </ProtectedRoute>
      } />

      <Route path="/tutor" element={
        <ProtectedRoute requiredRole="tutor">
          <TutorPortal />
        </ProtectedRoute>
      } />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppStateProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </AppStateProvider>
    </BrowserRouter>
  )
}
