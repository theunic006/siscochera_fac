import { Link, useLocation } from 'react-router-dom'
import { useTheme } from '../../contexts/ThemeContext'
import { useAuth } from '../../contexts/AuthContext'
import { useState, useEffect } from 'react'
import sunatService from '../../services/sunatService'

const Layout = ({ children }) => {
  const location = useLocation()
  const { theme, toggleTheme } = useTheme()
  const { user, logout } = useAuth()
  const [sunatEnv, setSunatEnv] = useState('test')

  useEffect(() => {
    // Cargar ambiente actual
    const currentEnv = sunatService.getEnvironment()
    setSunatEnv(currentEnv)
  }, [])

  const toggleSunatEnvironment = () => {
    const newEnv = sunatEnv === 'test' ? 'production' : 'test'
    sunatService.setEnvironment(newEnv)
    setSunatEnv(newEnv)
    
    // Mostrar notificación
    const envName = newEnv === 'test' ? 'DESARROLLO (TEST)' : 'PRODUCCIÓN'
    const envUrl = newEnv === 'test' 
      ? 'https://app.apisunat.pe/api/test/documents' 
      : 'https://app.apisunat.pe/api/v2/documents'
    
    alert(`🔄 Ambiente SUNAT cambiado a:\n\n${envName}\n${envUrl}`)
  }

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/nueva-factura', label: 'Nueva Factura', icon: '📝' },
    { path: '/comprobantes', label: 'Comprobantes', icon: '📄' },
    { path: '/consulta-sunat', label: 'Consulta SUNAT', icon: '🔍' },
    { path: '/pruebas-sunat', label: 'Pruebas SUNAT', icon: '🧪' },
    { path: '/configuracion', label: 'Configuración', icon: '⚙️' }
  ]

  const handleLogout = () => {
    if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
      logout()
    }
  }

  // Obtener iniciales del nombre del usuario
  const getInitials = (name) => {
    if (!name) return 'US'
    const parts = name.trim().split(' ')
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
    }
    return name.substring(0, 2).toUpperCase()
  }

  return (
    <div className="drawer lg:drawer-open">
      <input id="my-drawer" type="checkbox" className="drawer-toggle" />
      
      <div className="drawer-content flex flex-col">
        {/* Navbar */}
        <div className="navbar bg-base-200 shadow-lg">
          <div className="flex-none lg:hidden">
            <label htmlFor="my-drawer" className="btn btn-square btn-ghost">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-6 h-6 stroke-current">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </label>
          </div>
          
          <div className="flex-1 px-2 mx-2">
            <div className="flex items-center gap-3">
              <span className="text-lg font-bold">Sistema de Facturación Electrónica</span>
              {/* Badge de ambiente */}
              <div className={`badge ${sunatEnv === 'production' ? 'badge-success' : 'badge-warning'} gap-1`}>
                {sunatEnv === 'production' ? '🟢 PRODUCCIÓN' : '🟡 TEST'}
              </div>
            </div>
          </div>
          
          <div className="flex-none gap-2">
            {/* Selector de tema */}
            <label className="swap swap-rotate btn btn-ghost btn-circle">
              <input type="checkbox" onChange={toggleTheme} checked={theme === 'dark'} />
              
              {/* sun icon */}
              <svg className="swap-on fill-current w-6 h-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z"/>
              </svg>
              
              {/* moon icon */}
              <svg className="swap-off fill-current w-6 h-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z"/>
              </svg>
            </label>

            {/* Usuario */}
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost btn-circle avatar placeholder">
                <div className="bg-neutral text-neutral-content rounded-full w-10">
                  <span className="text-sm">{getInitials(user?.name)}</span>
                </div>
              </label>
              <ul tabIndex={0} className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-64">
                {/* Información del usuario */}
                <li className="menu-title">
                  <div className="flex flex-col gap-1">
                    <span className="font-bold text-base">{user?.name}</span>
                    <span className="text-xs opacity-70">{user?.email}</span>
                    {user?.id_company && (
                      <span className="badge badge-primary badge-sm mt-1">
                        Empresa ID: {user.id_company}
                      </span>
                    )}
                  </div>
                </li>
                <li className="mt-2"><hr /></li>
                
                {/* Opciones */}
                <li>
                  <Link to="/perfil" className="gap-2">
                    <span>👤</span>
                    <span>Mi Perfil</span>
                  </Link>
                </li>
                <li>
                  <Link to="/configuracion" className="gap-2">
                    <span>⚙️</span>
                    <span>Configuración</span>
                  </Link>
                </li>
                <li><hr /></li>
                <li>
                  <a onClick={handleLogout} className="text-error gap-2">
                    <span>🚪</span>
                    <span>Cerrar Sesión</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contenido principal */}
        <main className="flex-1 p-6 bg-base-100">
          {children}
        </main>
      </div>

      {/* Sidebar */}
      <div className="drawer-side z-10">
        <label htmlFor="my-drawer" className="drawer-overlay"></label>
        <aside className="bg-base-200 w-64 min-h-full">
          <div className="flex flex-col h-full">
            <div className="p-4 text-center bg-primary text-primary-content">
              <h2 className="text-2xl font-bold">🅿️ Cochera</h2>
              <p className="text-sm">Facturación SUNAT</p>
            </div>
            
            <ul className="menu p-4 flex-1">
              {menuItems.map((item) => (
                <li key={item.path} className="mb-1">
                  <Link
                    to={item.path}
                    className={`flex items-center gap-3 ${
                      location.pathname === item.path ? 'active' : ''
                    }`}
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <span className="font-medium">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="p-4 border-t border-base-300 space-y-3">
              {/* Switch de Ambiente SUNAT */}
              <div className="form-control">
                <label className="label cursor-pointer justify-start gap-3">
                  <input 
                    type="checkbox" 
                    className="toggle toggle-success" 
                    checked={sunatEnv === 'production'}
                    onChange={toggleSunatEnvironment}
                  />
                  <div className="flex flex-col">
                    <span className="label-text font-semibold">
                      {sunatEnv === 'production' ? '🟢 PRODUCCIÓN' : '🟡 DESARROLLO'}
                    </span>
                  </div>
                </label>
              </div>

              {/* Indicador de conexión */}
              <div className={`alert ${sunatEnv === 'production' ? 'alert-success' : 'alert-warning'} py-2`}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold">
                    {sunatEnv === 'production' ? 'Ambiente Real' : 'Ambiente de Pruebas'}
                  </span>
                  <span className="text-xs opacity-70">
                    Conectado a SUNAT
                  </span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default Layout
