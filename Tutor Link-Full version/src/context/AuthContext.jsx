import { createContext, useContext, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import * as authService from '../lib/auth'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const login = useCallback(async (email, password, role) => {
    setLoading(true)
    try {
      const u = await authService.signIn(email, password, role)
      setUser(u)
      if (role === 'admin') navigate('/admin')
      else if (role === 'tutor') navigate('/tutor')
      else navigate('/apply')
      return u
    } finally {
      setLoading(false)
    }
  }, [navigate])

  const register = useCallback(async (data) => {
    setLoading(true)
    try {
      const u = await authService.register(data)
      setUser(u)
      navigate('/apply')
      return u
    } finally {
      setLoading(false)
    }
  }, [navigate])

  const logout = useCallback(async () => {
    await authService.signOut()
    setUser(null)
    navigate('/')
  }, [navigate])

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
