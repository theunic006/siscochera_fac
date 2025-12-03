import api from './api'

const authService = {
  // Iniciar sesión
  login: async (email, password) => {
    try {
      const response = await api.post('/auth/login', {
        email,
        password
      })
      
      if (response.data.success) {
        const userId = response.data.data.user.id
        const accessToken = response.data.data.access_token
        
        // Guardar token de acceso
        localStorage.setItem('token', accessToken)
        localStorage.setItem('user', JSON.stringify(response.data.data.user))
        
        // Obtener datos completos del usuario (incluye company con token SUNAT)
        try {
          const userDetails = await authService.getUserDetails(userId)
          if (userDetails.success) {
            // Guardar datos completos
            localStorage.setItem('user_complete', JSON.stringify(userDetails.data))
            
            // Extraer y guardar token SUNAT si existe
            if (userDetails.data.company?.token) {
              localStorage.setItem('sunat_api_token', userDetails.data.company.token)
              console.log('✅ Token SUNAT configurado desde company')
            }
          }
        } catch (error) {
          console.warn('No se pudieron cargar datos completos del usuario:', error)
        }
        
        return {
          success: true,
          user: response.data.data.user,
          token: accessToken
        }
      }
      
      return {
        success: false,
        message: response.data.message || 'Error al iniciar sesión'
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Error de conexión'
      }
    }
  },

  // Cerrar sesión
  logout: async () => {
    try {
      await api.post('/auth/logout')
    } catch (error) {
      console.error('Error al cerrar sesión:', error)
    } finally {
      // Limpiar todos los datos locales
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      localStorage.removeItem('user_complete')
      localStorage.removeItem('sunat_api_token')
      window.location.href = '/login'
    }
  },

  // Obtener detalles completos del usuario
  getUserDetails: async (userId) => {
    try {
      const response = await api.get(`/users/${userId}`)
      
      if (response.data.success) {
        return {
          success: true,
          data: response.data.data
        }
      }
      
      return {
        success: false,
        message: response.data.message || 'Error al obtener datos del usuario'
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Error de conexión',
        error: error.response?.data
      }
    }
  },

  // Obtener usuario actual (básico)
  getCurrentUser: () => {
    const userStr = localStorage.getItem('user')
    return userStr ? JSON.parse(userStr) : null
  },

  // Obtener usuario completo (con company, role, etc)
  getCompleteUser: () => {
    const userStr = localStorage.getItem('user_complete')
    return userStr ? JSON.parse(userStr) : null
  },

  // Obtener datos de la empresa
  getCompany: () => {
    const user = authService.getCompleteUser()
    return user?.company || null
  },

  // Obtener token SUNAT de la empresa
  getSunatToken: () => {
    const savedToken = localStorage.getItem('sunat_api_token')
    if (savedToken) return savedToken
    
    // Intentar obtener desde user_complete
    const user = authService.getCompleteUser()
    return user?.company?.token || null
  },

  // Obtener rol del usuario
  getRole: () => {
    const user = authService.getCompleteUser()
    return user?.role || null
  },

  // Obtener token
  getToken: () => {
    return localStorage.getItem('token')
  },

  // Verificar si está autenticado
  isAuthenticated: () => {
    return !!localStorage.getItem('token')
  },

  // Actualizar datos del usuario
  updateUser: (userData) => {
    localStorage.setItem('user', JSON.stringify(userData))
  }
}

export default authService
