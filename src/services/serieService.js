import apiFacturacion from './apiFacturacion'

// Servicio para gestión de series
const serieService = {
  // Obtener todas las series
  getSeries: async () => {
    try {
      const response = await apiFacturacion.get('/series')
      return response.data
    } catch (error) {
      console.error('Error al obtener series:', error)
      // Retornar array vacío en lugar de lanzar error
      return []
    }
  },

  // Obtener una serie por ID
  getSerie: async (id) => {
    const response = await apiFacturacion.get(`/series/${id}`)
    return response.data
  },

  // Obtener series por tipo de comprobante
  getSeriesByTipo: async (tipo) => {
    try {
      const response = await apiFacturacion.get('/series', {
        params: { tipo_comprobante: tipo }
      })
      return response.data.data || response.data
    } catch (error) {
      console.error('Error al obtener series por tipo:', error)
      throw error
    }
  },

  // Crear nueva serie
  createSerie: async (data) => {
    const response = await apiFacturacion.post('/series', data)
    return response.data
  },

  // Actualizar serie
  updateSerie: async (id, data) => {
    const response = await apiFacturacion.put(`/series/${id}`, data)
    return response.data
  },

  // Eliminar serie
  deleteSerie: async (id) => {
    const response = await apiFacturacion.delete(`/series/${id}`)
    return response.data
  }
}

export default serieService
