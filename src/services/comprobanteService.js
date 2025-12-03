import apiFacturacion from './apiFacturacion'

// Servicio para gestión de comprobantes electrónicos
const comprobanteService = {
  // Obtener listado de comprobantes con filtros
  getComprobantes: async (filters = {}) => {
    const params = new URLSearchParams()
    
    if (filters.tipo) params.append('tipo', filters.tipo)
    if (filters.fechaInicio) params.append('fecha_inicio', filters.fechaInicio)
    if (filters.fechaFin) params.append('fecha_fin', filters.fechaFin)
    if (filters.cliente) params.append('cliente', filters.cliente)
    if (filters.estado) params.append('estado', filters.estado)
    if (filters.page) params.append('page', filters.page)
    if (filters.limit) params.append('limit', filters.limit)
    
    const response = await apiFacturacion.get(`/comprobantes?${params.toString()}`)
    return response.data
  },

  // Obtener estadísticas del día de hoy
  getEstadisticasHoy: async () => {
    try {
      const hoy = new Date().toISOString().split('T')[0]
      const response = await apiFacturacion.get('/comprobantes', {
        params: {
          fecha_inicio: hoy,
          fecha_fin: hoy
        }
      })
      
      const comprobantes = response.data.data || response.data
      
      // Calcular estadísticas
      const facturas = comprobantes.filter(c => c.tipo_comprobante === '01')
      const boletas = comprobantes.filter(c => c.tipo_comprobante === '03')
      const totalFacturado = comprobantes.reduce((sum, c) => sum + parseFloat(c.total || 0), 0)
      
      return {
        facturas_hoy: facturas.length,
        boletas_hoy: boletas.length,
        total_facturado: totalFacturado,
        total_comprobantes: comprobantes.length
      }
    } catch (error) {
      console.error('Error al obtener estadísticas:', error)
      // Retornar estadísticas vacías en lugar de lanzar error
      return {
        facturas_hoy: 0,
        boletas_hoy: 0,
        total_facturado: 0,
        total_comprobantes: 0
      }
    }
  },

  // Obtener últimos comprobantes
  getUltimosComprobantes: async (limit = 10) => {
    try {
      const response = await apiFacturacion.get('/comprobantes', {
        params: {
          limit: limit,
          sort: 'desc'
        }
      })
      return response.data.data || response.data
    } catch (error) {
      console.error('Error al obtener últimos comprobantes:', error)
      // Retornar array vacío en lugar de lanzar error
      return []
    }
  },

  // Obtener detalle de un comprobante específico
  getComprobante: async (id) => {
    const response = await apiFacturacion.get(`/comprobantes/${id}`)
    return response.data
  },

  // Crear nueva factura o boleta
  createComprobante: async (data) => {
    const response = await apiFacturacion.post('/comprobantes', data)
    return response.data
  },

  // Enviar comprobante a SUNAT
  enviarSunat: async (id) => {
    const response = await apiFacturacion.post(`/comprobantes/${id}/enviar-sunat`)
    return response.data
  },

  // Consultar estado en SUNAT
  consultarEstadoSunat: async (id) => {
    const response = await apiFacturacion.get(`/comprobantes/${id}/estado-sunat`)
    return response.data
  },

  // Anular comprobante
  anularComprobante: async (id, motivo) => {
    const response = await apiFacturacion.post(`/comprobantes/${id}/anular`, { motivo })
    return response.data
  },

  // Descargar PDF
  descargarPDF: async (id) => {
    const response = await apiFacturacion.get(`/comprobantes/${id}/pdf`, {
      responseType: 'blob'
    })
    return response.data
  },

  // Descargar XML
  descargarXML: async (id) => {
    const response = await apiFacturacion.get(`/comprobantes/${id}/xml`, {
      responseType: 'blob'
    })
    return response.data
  },

  // Descargar XML
  descargarXML: async (id) => {
    const response = await api.get(`/comprobantes/${id}/xml`, {
      responseType: 'blob'
    })
    return response.data
  },

  // Obtener estadísticas del dashboard
  getEstadisticasHoy: async () => {
    const response = await api.get('/comprobantes/estadisticas/hoy')
    return response.data
  },

  // Obtener últimos comprobantes
  getUltimosComprobantes: async (limit = 10) => {
    const response = await api.get(`/comprobantes/ultimos?limit=${limit}`)
    return response.data
  },

  // Obtener comprobantes por fecha
  getComprobantesPorFecha: async (fecha = null) => {
    const fechaConsulta = fecha || new Date().toISOString().split('T')[0]
    const response = await api.get(`/comprobantes/por-fecha/${fechaConsulta}`)
    return response.data
  }
}

export default comprobanteService
