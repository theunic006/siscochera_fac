import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import authService from '../services/authService'
import sunatService from '../services/sunatService'
import LoadingSpinner from '../components/common/LoadingSpinner'
import Alert from '../components/common/Alert'

const PerfilUsuario = () => {
  const { user } = useAuth()
  const [userComplete, setUserComplete] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [tokenSunat, setTokenSunat] = useState('')

  useEffect(() => {
    cargarDatosCompletos()
  }, [user])

  const cargarDatosCompletos = async () => {
    if (!user?.id) return

    setLoading(true)
    setError('')

    try {
      // Intentar obtener desde localStorage primero
      let userData = authService.getCompleteUser()

      // Si no existe, hacer la petición
      if (!userData) {
        const resultado = await authService.getUserDetails(user.id)
        if (resultado.success) {
          userData = resultado.data
          localStorage.setItem('user_complete', JSON.stringify(userData))
          
          // Guardar token SUNAT si existe
          if (userData.company?.token) {
            localStorage.setItem('sunat_api_token', userData.company.token)
            sunatService.setToken(userData.company.token)
          }
        } else {
          setError(resultado.message)
        }
      }

      setUserComplete(userData)
      
      // Obtener token SUNAT
      const token = authService.getSunatToken() || sunatService.getToken()
      setTokenSunat(token)

    } catch (err) {
      setError('Error al cargar datos del usuario')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const copiarToken = () => {
    if (tokenSunat) {
      navigator.clipboard.writeText(tokenSunat)
      alert('✅ Token copiado al portapapeles')
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <LoadingSpinner />
      </div>
    )
  }

  if (error) {
    return <Alert type="error" message={error} />
  }

  if (!userComplete) {
    return <Alert type="warning" message="No se pudieron cargar los datos del usuario" />
  }

  const { company, role } = userComplete

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">👤 Mi Perfil</h1>
        <p className="text-base-content/70">
          Información completa del usuario y empresa
        </p>
      </div>

      {/* Información del Usuario */}
      <div className="card bg-base-200">
        <div className="card-body">
          <h2 className="card-title">
            👤 Información Personal
            <div className={`badge ${
              userComplete.estado === 'ACTIVO' ? 'badge-success' : 
              userComplete.estado === 'SUSPENDIDO' ? 'badge-error' : 
              'badge-warning'
            }`}>
              {userComplete.estado}
            </div>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Avatar y nombre */}
            <div className="flex flex-col items-center md:items-start gap-4">
              <div className="avatar placeholder">
                <div className="bg-primary text-primary-content rounded-full w-24">
                  <span className="text-3xl">
                    {userComplete.name.charAt(0).toUpperCase()}
                  </span>
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold">{userComplete.name}</div>
                <div className="text-base-content/70">{userComplete.email}</div>
                <div className="badge badge-primary mt-2">ID: {userComplete.id}</div>
              </div>
            </div>

            {/* Detalles */}
            <div className="space-y-3">
              <div>
                <label className="label">
                  <span className="label-text font-semibold">Rol</span>
                </label>
                <div className="text-lg">
                  {role?.descripcion || 'Sin rol'}
                  {role?.estado_info?.is_active && (
                    <span className="badge badge-success ml-2">Activo</span>
                  )}
                </div>
              </div>

              <div>
                <label className="label">
                  <span className="label-text font-semibold">Empresa</span>
                </label>
                <div className="text-lg">
                  {company?.nombre || 'Sin empresa'}
                </div>
              </div>

              <div>
                <label className="label">
                  <span className="label-text font-semibold">Fecha de Registro</span>
                </label>
                <div>{new Date(userComplete.created_at).toLocaleDateString('es-PE')}</div>
              </div>

              <div>
                <label className="label">
                  <span className="label-text font-semibold">Última Actualización</span>
                </label>
                <div>{new Date(userComplete.updated_at).toLocaleDateString('es-PE')}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Información de la Empresa */}
      {company && (
        <div className="card bg-base-200">
          <div className="card-body">
            <h2 className="card-title">
              🏢 Información de la Empresa
              <div className={`badge ${
                company.estado === 'activo' ? 'badge-success' : 'badge-error'
              }`}>
                {company.estado}
              </div>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Datos generales */}
              <div className="space-y-3">
                <div>
                  <label className="label">
                    <span className="label-text font-semibold">Nombre</span>
                  </label>
                  <div className="text-xl font-bold">{company.nombre}</div>
                </div>

                <div>
                  <label className="label">
                    <span className="label-text font-semibold">RUC</span>
                  </label>
                  <div className="text-lg font-mono">{company.ruc}</div>
                </div>

                <div>
                  <label className="label">
                    <span className="label-text font-semibold">Ubicación</span>
                  </label>
                  <div>{company.ubicacion}</div>
                </div>

                <div>
                  <label className="label">
                    <span className="label-text font-semibold">Descripción</span>
                  </label>
                  <div>{company.descripcion}</div>
                </div>
              </div>

              {/* Capacidad y configuración */}
              <div className="space-y-3">
                <div className="stats shadow">
                  <div className="stat">
                    <div className="stat-title">Capacidad</div>
                    <div className="stat-value text-primary">{company.capacidad}</div>
                    <div className="stat-desc">Espacios totales</div>
                  </div>
                </div>

                <div>
                  <label className="label">
                    <span className="label-text font-semibold">Impresora Entrada</span>
                  </label>
                  <div className="badge badge-outline">{company.imp_input}</div>
                </div>

                <div>
                  <label className="label">
                    <span className="label-text font-semibold">Impresora Salida</span>
                  </label>
                  <div className="badge badge-outline">{company.imp_output}</div>
                </div>

                {company.logo && (
                  <div>
                    <label className="label">
                      <span className="label-text font-semibold">Logo</span>
                    </label>
                    <div className="avatar">
                      <div className="w-16 rounded">
                        <img src={`/${company.logo}`} alt="Logo empresa" />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Ngrok URL */}
            {company.ngrok && (
              <div className="mt-4">
                <label className="label">
                  <span className="label-text font-semibold">🌐 URL Ngrok</span>
                </label>
                <div className="mockup-code">
                  <pre><code>{company.ngrok}</code></pre>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Token SUNAT */}
      {company?.token && (
        <div className="card bg-gradient-to-r from-primary to-secondary text-primary-content">
          <div className="card-body">
            <h2 className="card-title">
              🔑 Token API SUNAT
              <div className="badge badge-success">Configurado</div>
            </h2>

            <div className="space-y-4">
              <p className="text-sm opacity-90">
                Este token se usa automáticamente para todas las operaciones de facturación electrónica
              </p>

              <div className="form-control">
                <div className="input-group">
                  <input
                    type="password"
                    className="input input-bordered flex-1 bg-base-100 text-base-content"
                    value={tokenSunat}
                    readOnly
                  />
                  <button 
                    className="btn btn-square"
                    onClick={copiarToken}
                  >
                    📋
                  </button>
                </div>
              </div>

              <div className="alert alert-info">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <div className="text-sm">
                  <div className="font-bold">💡 Token Activo</div>
                  <div>• Se carga automáticamente al iniciar sesión</div>
                  <div>• Se usa en todas las consultas a SUNAT (RUC, DNI, CPE)</div>
                  <div>• Se usa al emitir facturas, boletas y notas</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Información del Rol */}
      {role && (
        <div className="card bg-base-200">
          <div className="card-body">
            <h2 className="card-title">
              🎭 Rol y Permisos
              <div className={`badge ${
                role.estado_info?.is_active ? 'badge-success' : 'badge-error'
              }`}>
                {role.estado_info?.label}
              </div>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="label">
                  <span className="label-text font-semibold">Rol</span>
                </label>
                <div className="text-xl">{role.descripcion}</div>
              </div>

              <div>
                <label className="label">
                  <span className="label-text font-semibold">Usuarios con este rol</span>
                </label>
                <div className="text-2xl font-bold">{role.users_count}</div>
              </div>

              <div>
                <label className="label">
                  <span className="label-text font-semibold">Estado</span>
                </label>
                <div className="flex gap-2">
                  {role.estado_info?.is_active && (
                    <div className="badge badge-success">Activo</div>
                  )}
                  {role.estado_info?.is_suspended && (
                    <div className="badge badge-error">Suspendido</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* JSON Completo */}
      <div className="collapse collapse-arrow bg-base-200">
        <input type="checkbox" />
        <div className="collapse-title text-xl font-medium">
          📄 Ver JSON Completo
        </div>
        <div className="collapse-content">
          <div className="mockup-code max-h-96 overflow-auto">
            <pre><code>{JSON.stringify(userComplete, null, 2)}</code></pre>
          </div>
        </div>
      </div>

      {/* Acciones */}
      <div className="card bg-base-200">
        <div className="card-body">
          <h2 className="card-title">⚡ Acciones Rápidas</h2>
          
          <div className="flex flex-wrap gap-4">
            <button 
              className="btn btn-primary"
              onClick={cargarDatosCompletos}
            >
              🔄 Recargar Datos
            </button>

            <button 
              className="btn btn-secondary"
              onClick={() => window.location.href = '/consulta-sunat'}
            >
              🔍 Consultar SUNAT
            </button>

            <button 
              className="btn btn-accent"
              onClick={() => window.location.href = '/pruebas-sunat'}
            >
              🧪 Probar APIs
            </button>

            <button 
              className="btn btn-info"
              onClick={() => {
                console.log('Usuario completo:', userComplete)
                console.log('Token SUNAT:', tokenSunat)
              }}
            >
              🐛 Log en Consola
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PerfilUsuario
