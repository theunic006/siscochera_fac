import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Alert from '../components/common/Alert'
import LoadingSpinner from '../components/common/LoadingSpinner'

const Login = () => {
  const navigate = useNavigate()
  const { login } = useAuth()
  
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Limpiar error al escribir
    if (error) setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validaciones
    if (!formData.email) {
      setError('Por favor ingresa tu email')
      return
    }
    
    if (!formData.password) {
      setError('Por favor ingresa tu contraseña')
      return
    }

    setLoading(true)
    setError('')

    try {
      const result = await login(formData.email, formData.password)
      
      if (result.success) {
        // Redirigir al dashboard
        navigate('/', { replace: true })
      } else {
        setError(result.message || 'Credenciales inválidas')
      }
    } catch (err) {
      setError('Error al conectar con el servidor')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      {/* Contenedor principal */}
      <div className="w-full max-w-md px-4">
        <div className="card bg-base-100 shadow-2xl">
          <div className="card-body">
            {/* Logo y título */}
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">🅿️</div>
              <h1 className="text-3xl font-bold">Sistema de Facturación</h1>
              <p className="text-base-content/70 mt-2">Cochera Perú</p>
            </div>

            {/* Alerta de error */}
            {error && (
              <Alert 
                type="error" 
                message={error} 
                onClose={() => setError('')}
                className="mb-4"
              />
            )}

            {/* Formulario */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Email</span>
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="admin@chicho.com"
                  className="input input-bordered w-full"
                  value={formData.email}
                  onChange={handleInputChange}
                  disabled={loading}
                  autoComplete="email"
                  autoFocus
                />
              </div>

              {/* Contraseña */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Contraseña</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="••••••••"
                    className="input input-bordered w-full pr-12"
                    value={formData.password}
                    onChange={handleInputChange}
                    disabled={loading}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 btn btn-ghost btn-sm btn-circle"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={loading}
                  >
                    {showPassword ? '👁️' : '👁️‍🗨️'}
                  </button>
                </div>
              </div>

              {/* Recordarme */}
              <div className="form-control">
                <label className="label cursor-pointer justify-start gap-3">
                  <input type="checkbox" className="checkbox checkbox-primary" />
                  <span className="label-text">Recordarme</span>
                </label>
              </div>

              {/* Botón de login */}
              <button
                type="submit"
                className="btn btn-primary w-full btn-lg"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <LoadingSpinner size="sm" />
                    <span>Iniciando sesión...</span>
                  </>
                ) : (
                  <>
                    <span>🔐</span>
                    <span>Iniciar Sesión</span>
                  </>
                )}
              </button>
            </form>

            {/* Links adicionales */}
            <div className="divider">O</div>
            
            <div className="text-center text-sm">
              <a href="#" className="link link-primary">
                ¿Olvidaste tu contraseña?
              </a>
            </div>

            {/* Información de prueba */}
            <div className="alert alert-info mt-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <div className="text-xs">
                <div className="font-bold">Credenciales de prueba:</div>
                <div>Email: admin@chicho.com</div>
                <div>Contraseña: 12345678</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-sm text-base-content/60">
          <p>© 2025 Cochera Perú - Sistema de Facturación Electrónica</p>
          <p className="mt-1">Integrado con SUNAT 🇵🇪</p>
        </div>
      </div>
    </div>
  )
}

export default Login
