import api from './api'

// Servicio para integración con sistema de cochera
const cocheraService = {
  // Obtener tickets pendientes de facturación
  getTicketsPendientes: async () => {
    const response = await api.get('/cochera/tickets-pendientes')
    return response.data
  },

  // Obtener detalle de un ticket
  getTicket: async (id) => {
    const response = await api.get(`/cochera/tickets/${id}`)
    return response.data
  },

  // Marcar ticket como facturado
  marcarFacturado: async (ticketId, comprobanteId) => {
    const response = await api.post(`/cochera/tickets/${ticketId}/facturar`, {
      comprobante_id: comprobanteId
    })
    return response.data
  },

  // Obtener tarifas vigentes
  getTarifas: async () => {
    const response = await api.get('/cochera/tarifas')
    return response.data
  },

  // Estadísticas de facturación del día
  getEstadisticasHoy: async () => {
    const response = await api.get('/cochera/estadisticas/hoy')
    return response.data
  }
}

export default cocheraService
