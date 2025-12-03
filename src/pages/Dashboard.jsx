import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import comprobanteService from '../services/comprobanteService'
import empresaService from '../services/empresaService'
import serieService from '../services/serieService'
import apiFacturacion from '../services/apiFacturacion'
import LoadingSpinner from '../components/common/LoadingSpinner'
import Alert from '../components/common/Alert'

const Dashboard = () => {
  const { user } = useAuth() // Obtener usuario autenticado
  const [loading, setLoading] = useState(true)
  const [estadisticas, setEstadisticas] = useState(null)
  const [ultimosComprobantes, setUltimosComprobantes] = useState([])
  const [empresa, setEmpresa] = useState(null)
  const [series, setSeries] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    cargarDatos()
  }, [])

  const cargarDatos = async () => {
    try {
      setLoading(true)
      setError('')
      const idEmpresa = 1

      const comprobantesResponse = await apiFacturacion.get('/comprobantes', {
        params: { limit: 5, sort: 'desc' }
      })

      // Extraer los comprobantes del response (puede venir en .data o directo)
      const comprobantesArray = comprobantesResponse.data.data || comprobantesResponse.data
      // 📊 Obtener TODOS los comprobantes y filtrar localmente por fecha de hoy
      const hoy = new Date().toISOString().split('T')[0]

      const todosComprobantesResponse = await apiFacturacion.get('/comprobantes', {
        params: { limit: 5000 }
      })
      
      const todosComprobantes = todosComprobantesResponse.data.data || todosComprobantesResponse.data || []
      // Filtrar comprobantes del día de hoy (comparando solo la fecha, sin hora)
      const comprobantesHoy = todosComprobantes.filter(c => {
        if (!c.fecha_emision) return false
        const fechaComprobante = c.fecha_emision.split('T')[0].split(' ')[0]
        return fechaComprobante === hoy
      })

      // Filtrar FACTURAS del día (tipo_comprobante === '01')
      const facturas = comprobantesHoy.filter(c => c.tipo_comprobante === '01')

      // Calcular estadísticas del día
      const boletas = comprobantesHoy.filter(c => c.tipo_comprobante === '03')
      const totalFacturado = comprobantesHoy.reduce((sum, c) => sum + parseFloat(c.total || 0), 0)
      
      const statsCalculadas = {
        facturas_hoy: facturas.length,
        boletas_hoy: boletas.length,
        total_facturado: totalFacturado,
        total_comprobantes: comprobantesHoy.length
      }

      const empresaResponse = await apiFacturacion.get('/empresas/1')
      const empresaData = empresaResponse.data.data || empresaResponse.data
      const seriesData = await serieService.getSeries()

      setEstadisticas(statsCalculadas)
      setUltimosComprobantes(comprobantesArray || [])
      setEmpresa(empresaData)
      setSeries(seriesData)
      
    } catch (err) {
      const errorMsg = err.message || 'Error desconocido'
      if (errorMsg.includes('Network Error') || errorMsg.includes('ECONNREFUSED')) {
        setError('⚠️ No se puede conectar con el servidor Laravel. Asegúrate de que esté corriendo en https://api.garage-peru.shop')
      } else {
        setError('Error al cargar datos. El servidor Laravel debe estar corriendo.')
      }
      console.error('❌ Error completo:', err)
      
      // Datos de respaldo en caso de error
      setEstadisticas({
        facturas_hoy: 0,
        boletas_hoy: 0,
        total_facturado: 0,
        total_comprobantes: 0
      })
      setUltimosComprobantes([])
      setEmpresa({
        razon_social: 'No disponible',
        ruc: 'N/A'
      })
      setSeries([])
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-base-content/70">Resumen de facturación del día</p>
        </div>
        <Link to="/nueva-factura" className="btn btn-primary">
          📝 Nueva Factura/Boleta
        </Link>
      </div>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="stat bg-base-200 rounded-lg shadow">
          <div className="stat-figure text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
          <div className="stat-title">Facturas Hoy</div>
          <div className="stat-value text-primary">{estadisticas?.facturas_hoy || 0}</div>
          <div className="stat-desc">Emitidas en el día</div>
        </div>

        <div className="stat bg-base-200 rounded-lg shadow">
          <div className="stat-figure text-secondary">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path>
            </svg>
          </div>
          <div className="stat-title">Boletas Hoy</div>
          <div className="stat-value text-secondary">{estadisticas?.boletas_hoy || 0}</div>
          <div className="stat-desc">Emitidas en el día</div>
        </div>

        <div className="stat bg-base-200 rounded-lg shadow">
          <div className="stat-figure text-success">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
          <div className="stat-title">Total Facturado</div>
          <div className="stat-value text-success">S/ {estadisticas?.total_facturado?.toFixed(2) || '0.00'}</div>
          <div className="stat-desc">Monto del día</div>
        </div>

        <div className="stat bg-base-200 rounded-lg shadow">
          <div className="stat-figure text-warning">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
          <div className="stat-title">Total Comprobantes</div>
          <div className="stat-value text-warning">{estadisticas?.total_comprobantes || 0}</div>
          <div className="stat-desc">Emitidos hoy</div>
        </div>
      </div>

      {/* Grid con dos columnas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Últimos Comprobantes */}
        <div className="card bg-base-200 shadow-xl">
          <div className="card-body">
            <h2 className="card-title">
              📄 Últimos 5 Comprobantes Emitidos
              <div className="badge badge-primary">{ultimosComprobantes?.length || 0}</div>
            </h2>
            
            {ultimosComprobantes && ultimosComprobantes.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="table table-zebra table-sm">
                  <thead>
                    <tr>
                      <th>Tipo</th>
                      <th>Serie-Correlativo</th>
                      <th>Fecha</th>
                      <th>Monto</th>
                      <th>Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ultimosComprobantes.slice(0, 5).map((comp, index) => (
                      <tr key={comp.id_comprobante || index}>
                        <td>
                          <div className="badge badge-sm">
                            {comp.tipo_comprobante === '01' ? '📋 FAC' : 
                             comp.tipo_comprobante === '03' ? '🧾 BOL' : 
                             comp.tipo_comprobante === '07' ? '↩️ NC' : 
                             comp.tipo_comprobante === '0101' ? '📝 FC' : 'DOC'}
                          </div>
                        </td>
                        <td className="font-mono font-bold">{comp.serie}-{comp.correlativo}</td>
                        <td className="text-xs">
                          {comp.fecha_emision ? new Date(comp.fecha_emision).toLocaleDateString('es-PE') : 'N/A'}
                        </td>
                        <td className="font-bold text-success">
                          S/ {comp.total ? parseFloat(comp.total).toFixed(2) : '0.00'}
                        </td>
                        <td>
                          <div className={`badge badge-xs ${
                            comp.estado_sunat === 'ACEPTADO' || comp.estado_sunat === 'ACEPTADA' ? 'badge-success' : 
                            comp.estado_sunat === 'RECHAZADO' ? 'badge-error' : 
                            'badge-warning'
                          }`}>
                            {comp.estado_sunat || 'EMITIDO'}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="alert alert-info">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <span>No hay comprobantes emitidos aún</span>
              </div>
            )}

            <div className="card-actions justify-end mt-4">
              <Link to="/comprobantes" className="btn btn-outline btn-sm">
                Ver Todos →
              </Link>
            </div>
          </div>
        </div>

        {/* Accesos Rápidos */}
        <div className="card bg-base-200 shadow-xl">
          <div className="card-body">
            <h2 className="card-title">🚀 Accesos Rápidos</h2>
            
            <div className="grid grid-cols-1 gap-3">
              <Link to="/nueva-factura" className="btn btn-lg btn-primary justify-start">
                <span className="text-2xl mr-2">📝</span>
                Nueva Factura/Boleta
              </Link>
              
              <Link to="/comprobantes" className="btn btn-lg btn-outline justify-start">
                <span className="text-2xl mr-2">📄</span>
                Ver Comprobantes
              </Link>
              
              <Link to="/configuracion" className="btn btn-lg btn-outline justify-start">
                <span className="text-2xl mr-2">⚙️</span>
                Configuración SUNAT
              </Link>
            </div>

            <div className="divider">Estado del Servicio</div>

            <div className="space-y-2">
              <div className="flex justify-between items-center p-3 bg-base-100 rounded-lg">
                <span className="font-medium">Empresa</span>
                <div className="badge badge-info">{empresa?.razon_social || 'Cargando...'}</div>
              </div>

              <div className="flex justify-between items-center p-3 bg-base-100 rounded-lg">
                <span className="font-medium">RUC</span>
                <div className="badge badge-ghost">{empresa?.ruc || 'N/A'}</div>
              </div>

              <div className="flex justify-between items-center p-3 bg-base-100 rounded-lg">
                <span className="font-medium">Series Activas</span>
                <div className="badge badge-success">{series?.length || 0}</div>
              </div>

              <div className="flex justify-between items-center p-3 bg-base-100 rounded-lg">
                <span className="font-medium">Conexión API</span>
                <div className="badge badge-success gap-2">
                  <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
                  Conectado
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Información Adicional */}
      <div className="alert alert-info shadow-lg">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
        <div>
          <h3 className="font-bold">Sistema de Facturación Electrónica</h3>
          <div className="text-xs">
            Conectado al sistema SUNAT para emisión de comprobantes electrónicos válidos en Perú
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
