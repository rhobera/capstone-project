import { createContext, useContext, useState, useEffect } from 'react'
import api from '../Lib/api'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)

  // Load user and token from localStorage on start
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('user')
      if (savedUser) setUser(JSON.parse(savedUser))
    } catch (e) {
      // ignore
    }
  }, [])

  const login = async (username, password) => {
    const data = await api.login(username, password)
    // TokenObtainPairView returns { access, refresh }
    if (data.access) {
      localStorage.setItem('token', data.access)
    }
    // fetch profile
    try {
      const profile = await api.fetchProfile()
      setUser(profile)
      localStorage.setItem('user', JSON.stringify(profile))
    } catch (e) {
      // ignore profile fetch errors for now
    }
    return data
  }

  const register = async (payload) => {
    const data = await api.register(payload)
    // If caller provided username & password, attempt to login automatically
    if (payload.username && payload.password) {
      try {
        await login(payload.username, payload.password)
      } catch (e) {
        // ignore
      }
    }
    return data
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return context
}