import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import apiFacturacion from '../services/apiFacturacion'
import LoadingSpinner from '../components/common/LoadingSpinner'
import Alert from '../components/common/Alert'

const ListadoComprobantes = () => {
  const [comprobantes, setComprobantes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  
  // Paginación
  const [paginacion, setPaginacion] = useState({
    currentPage: 1,
    perPage: 15,
    total: 0,
    lastPage: 1
  })
  
  // Filtros
  const [filtros, setFiltros] = useState({
    tipo: '',
    fechaInicio: '',
    fechaFin: '',
    cliente: '',
    estado: '',
    page: 1
  })

  useEffect(() => {
    cargarComprobantes()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtros.page])

  const cargarComprobantes = async () => {
    try {
      setLoading(true)
      setError('')
      
      const params = {
        page: filtros.page,
        limit: 15
      }
      
      if (filtros.tipo) params.tipo = filtros.tipo
      if (filtros.fechaInicio) params.fecha_inicio = filtros.fechaInicio
      if (filtros.fechaFin) params.fecha_fin = filtros.fechaFin
      if (filtros.cliente) params.cliente = filtros.cliente
      if (filtros.estado) params.estado = filtros.estado
      
      const response = await apiFacturacion.get('/comprobantes', { params })
      
      const data = response.data
      setComprobantes(data.data || [])
      setPaginacion({
        currentPage: data.current_page || 1,
        perPage: data.per_page || 15,
        total: data.total || 0,
        lastPage: data.last_page || 1
      })

    } catch (err) {
      setError('Error al cargar los comprobantes')
      console.error('❌ Error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleFiltroChange = (campo, valor) => {
    setFiltros(prev => ({
      ...prev,
      [campo]: valor
    }))
  }

  const aplicarFiltros = () => {
    setFiltros(prev => ({ ...prev, page: 1 }))
    cargarComprobantes()
  }

  const limpiarFiltros = () => {
    setFiltros({
      tipo: '',
      fechaInicio: '',
      fechaFin: '',
      cliente: '',
      estado: '',
      page: 1
    })
    setTimeout(() => cargarComprobantes(), 100)
  }
  
  const cambiarPagina = (nuevaPagina) => {
    if (nuevaPagina >= 1 && nuevaPagina <= paginacion.lastPage) {
      setFiltros(prev => ({ ...prev, page: nuevaPagina }))
    }
  }

  const descargarPDF = async (id) => {
    try {
      setSuccess('Función de descarga en desarrollo')
    } catch (err) {
      setError('Error al descargar el PDF')
    }
  }

  const getBadgeEstado = (estado) => {
    const estados = {
      'CONTADO': 'badge-success',
      'EMITIDO': 'badge-info',
      'ENVIADO': 'badge-warning',
      'ACEPTADO': 'badge-success',
      'ACEPTADA': 'badge-success',
      'RECHAZADO': 'badge-error',
      'ANULADO': 'badge-error'
    }
    return estados[estado] || 'badge-ghost'
  }
  
  const getTipoComprobante = (tipo) => {
    const tipos = {
      '01': { texto: 'FACTURA', badge: 'badge-primary', emoji: '📋' },
      '03': { texto: 'BOLETA', badge: 'badge-secondary', emoji: '🧾' },
      '07': { texto: 'NC', badge: 'badge-warning', emoji: '↩️' },
      '0101': { texto: 'FC', badge: 'badge-info', emoji: '📝' }
    }
    return tipos[tipo] || { texto: 'DOC', badge: 'badge-ghost', emoji: '📄' }
  }
  
  const formatearFecha = (fecha) => {
    if (!fecha) return 'N/A'
    const date = new Date(fecha)
    return date.toLocaleDateString('es-PE', { 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric' 
    })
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
          <h1 className="text-3xl font-bold">Comprobantes Electrónicos</h1>
          <p className="text-base-content/70">Listado de facturas y boletas emitidas</p>
        </div>
        <Link to="/nueva-factura" className="btn btn-primary">
          📝 Nueva Factura/Boleta
        </Link>
      </div>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

      {/* Panel de Filtros */}
      <div className="card bg-base-200 shadow-xl">
        <div className="card-body">
          <h2 className="card-title text-lg mb-4">🔍 Filtros de Búsqueda</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {/* Tipo */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Tipo</span>
              </label>
              <select 
                className="select select-bordered"
                value={filtros.tipo}
                onChange={(e) => handleFiltroChange('tipo', e.target.value)}
              >
                <option value="">Todos</option>
                <option value="01">Factura</option>
                <option value="03">Boleta</option>
                <option value="07">Nota de Crédito</option>
              </select>
            </div>

            {/* Fecha Inicio */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Fecha Inicio</span>
              </label>
              <input 
                type="date"
                className="input input-bordered"
                value={filtros.fechaInicio}
                onChange={(e) => handleFiltroChange('fechaInicio', e.target.value)}
              />
            </div>

            {/* Fecha Fin */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Fecha Fin</span>
              </label>
              <input 
                type="date"
                className="input input-bordered"
                value={filtros.fechaFin}
                onChange={(e) => handleFiltroChange('fechaFin', e.target.value)}
              />
            </div>

            {/* Cliente */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Cliente</span>
              </label>
              <input 
                type="text"
                placeholder="Nombre o documento"
                className="input input-bordered"
                value={filtros.cliente}
                onChange={(e) => handleFiltroChange('cliente', e.target.value)}
              />
            </div>

            {/* Estado */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Estado</span>
              </label>
              <select 
                className="select select-bordered"
                value={filtros.estado}
                onChange={(e) => handleFiltroChange('estado', e.target.value)}
              >
                <option value="">Todos</option>
                <option value="BORRADOR">Borrador</option>
                <option value="EMITIDO">Emitido</option>
                <option value="ENVIADO">Enviado</option>
                <option value="ACEPTADO">Aceptado</option>
                <option value="RECHAZADO">Rechazado</option>
                <option value="ANULADO">Anulado</option>
              </select>
            </div>
          </div>

          <div className="card-actions justify-end mt-4">
            <button onClick={limpiarFiltros} className="btn btn-ghost">
              Limpiar
            </button>
            <button onClick={aplicarFiltros} className="btn btn-primary">
              Buscar
            </button>
          </div>
        </div>
      </div>

      {/* Tabla de Comprobantes */}
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <div className="flex justify-between items-center mb-4">
            <h2 className="card-title">
              📋 Comprobantes 
              <div className="badge badge-lg">{paginacion.total}</div>
            </h2>
            <div className="text-sm text-base-content/70">
              Mostrando {comprobantes.length} de {paginacion.total} comprobantes
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="table table-zebra table-sm">
              <thead>
                <tr>
                  <th>Tipo</th>
                  <th>Serie-Correlativo</th>
                  <th>Fecha Emisión</th>
                  <th>Cliente</th>
                  <th className="text-right">Total</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {comprobantes && comprobantes.length > 0 ? (
                  comprobantes.map((comp, index) => {
                    const tipoInfo = getTipoComprobante(comp.tipo_comprobante)
                    return (
                      <tr key={comp.id_comprobante || `comp-${index}`} className="hover">
                        <td>
                          <div className={`badge ${tipoInfo.badge} badge-sm gap-1`}>
                            <span>{tipoInfo.emoji}</span>
                            <span>{tipoInfo.texto}</span>
                          </div>
                        </td>
                        <td className="font-mono font-bold">
                          {comp.serie}-{comp.correlativo}
                        </td>
                        <td className="text-sm">
                          {formatearFecha(comp.fecha_emision)}
                        </td>
                        <td>
                          <div className="max-w-xs truncate">
                            <div className="font-medium text-sm">
                              {comp.cliente?.razon_social || comp.razon_social || 'N/A'}
                            </div>
                            <div className="text-xs text-base-content/70">
                              {comp.cliente?.numero_documento || comp.numero_documento || 'Sin documento'}
                            </div>
                          </div>
                        </td>
                        <td className="text-right">
                          <span className="font-bold text-success">
                            S/ {parseFloat(comp.total || 0).toFixed(2)}
                          </span>
                        </td>
                        <td>
                          <div className={`badge badge-xs ${getBadgeEstado(comp.estado_sunat || comp.condicion_pago)}`}>
                            {comp.estado_sunat || comp.condicion_pago || 'EMITIDO'}
                          </div>
                        </td>
                        <td>
                          <div className="dropdown dropdown-end">
                            <label tabIndex={0} className="btn btn-ghost btn-xs">
                              ⋮
                            </label>
                            <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52">
                              <li>
                                <Link to={`/comprobante/${comp.id_comprobante}`}>
                                  👁️ Ver Detalle
                                </Link>
                              </li>
                              <li>
                                <button onClick={() => descargarPDF(comp.id_comprobante)}>
                                  📄 Descargar PDF
                                </button>
                              </li>
                            </ul>
                          </div>
                        </td>
                      </tr>
                    )
                  })
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center py-8">
                      <div className="flex flex-col items-center gap-4">
                        <span className="text-6xl">📄</span>
                        <p className="text-lg">No se encontraron comprobantes</p>
                        <Link to="/nueva-factura" className="btn btn-primary">
                          Crear Primer Comprobante
                        </Link>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Paginación */}
          {paginacion.lastPage > 1 && (
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6">
              <div className="text-sm text-base-content/70">
                Página {paginacion.currentPage} de {paginacion.lastPage}
              </div>
              
              <div className="join">
                <button 
                  className="join-item btn btn-sm"
                  onClick={() => cambiarPagina(1)}
                  disabled={paginacion.currentPage === 1}
                >
                  «
                </button>
                <button 
                  className="join-item btn btn-sm"
                  onClick={() => cambiarPagina(paginacion.currentPage - 1)}
                  disabled={paginacion.currentPage === 1}
                >
                  ‹
                </button>
                
                {/* Páginas */}
                {[...Array(Math.min(5, paginacion.lastPage))].map((_, i) => {
                  let pageNum
                  if (paginacion.lastPage <= 5) {
                    pageNum = i + 1
                  } else if (paginacion.currentPage <= 3) {
                    pageNum = i + 1
                  } else if (paginacion.currentPage >= paginacion.lastPage - 2) {
                    pageNum = paginacion.lastPage - 4 + i
                  } else {
                    pageNum = paginacion.currentPage - 2 + i
                  }
                  
                  return (
                    <button
                      key={`page-${i}-${pageNum}`}
                      className={`join-item btn btn-sm ${paginacion.currentPage === pageNum ? 'btn-active' : ''}`}
                      onClick={() => cambiarPagina(pageNum)}
                    >
                      {pageNum}
                    </button>
                  )
                })}
                
                <button 
                  className="join-item btn btn-sm"
                  onClick={() => cambiarPagina(paginacion.currentPage + 1)}
                  disabled={paginacion.currentPage === paginacion.lastPage}
                >
                  ›
                </button>
                <button 
                  className="join-item btn btn-sm"
                  onClick={() => cambiarPagina(paginacion.lastPage)}
                  disabled={paginacion.currentPage === paginacion.lastPage}
                >
                  »
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Resumen */}
      {comprobantes && comprobantes.length > 0 && (
        <div className="stats stats-vertical lg:stats-horizontal shadow w-full">
          <div className="stat">
            <div className="stat-figure text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
            <div className="stat-title">Total Base de Datos</div>
            <div className="stat-value text-primary">{paginacion.total}</div>
            <div className="stat-desc">Comprobantes registrados</div>
          </div>
          
          <div className="stat">
            <div className="stat-figure text-secondary">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
              </svg>
            </div>
            <div className="stat-title">Mostrando Ahora</div>
            <div className="stat-value text-secondary">{comprobantes.length}</div>
            <div className="stat-desc">En esta página</div>
          </div>
          
          <div className="stat">
            <div className="stat-figure text-success">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <div className="stat-title">Total en Página</div>
            <div className="stat-value text-success">
              S/ {comprobantes.reduce((sum, c) => sum + parseFloat(c.total || 0), 0).toFixed(2)}
            </div>
            <div className="stat-desc">Suma de esta página</div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ListadoComprobantes
