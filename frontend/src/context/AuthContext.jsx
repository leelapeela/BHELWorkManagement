import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import api from '../services/api.js'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const clearSession = useCallback(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
    setIsAuthenticated(false)
  }, [])

  const logout = useCallback(() => {
    clearSession()
  }, [clearSession])

  const login = useCallback(async (id, password) => {
    setLoading(true)
    try {
      const response = await api.post('/auth/login', { id, password })
      const responseData = response.data
      const token = responseData.token
      const userData = responseData.user || responseData.data

      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(userData))
      setUser(userData)
      setIsAuthenticated(true)
      return userData
    } catch (error) {
      clearSession()

      if (error.response && error.response.data && error.response.data.message) {
        throw new Error(error.response.data.message)
      }
      if (error.request) {
        throw new Error('Network error. Please check your connection and try again.')
      }
      throw new Error('Unable to login. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [clearSession])

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('token')
      const storedUser = localStorage.getItem('user')

      if (!token) {
        setLoading(false)
        return
      }

      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser))
          setIsAuthenticated(true)
        } catch (_) {
          localStorage.removeItem('user')
        }
      }

      try {
        const response = await api.get('/auth/me')
        const userData = response.data.user || response.data.data
        setUser(userData)
        setIsAuthenticated(true)
        localStorage.setItem('user', JSON.stringify(userData))
      } catch (_) {
        clearSession()
      } finally {
        setLoading(false)
      }
    }

    initAuth()
  }, [clearSession])

  return (
    <AuthContext.Provider value={{ user, loading, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export default AuthContext
