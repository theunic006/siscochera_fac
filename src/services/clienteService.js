import api from './api'

// Servicio para gestión de clientes
const clienteService = {
  // Buscar cliente por DNI o RUC
  buscarCliente: async (documento) => {
    const response = await api.get(`/clientes/buscar/${documento}`)
    return response.data
  },

  // Consultar en SUNAT (para validar RUC)
  consultarRUC: async (ruc) => {
    const response = await api.get(`/clientes/consultar-ruc/${ruc}`)
    return response.data
  },

  // Consultar DNI en RENIEC
  consultarDNI: async (dni) => {
    const response = await api.get(`/clientes/consultar-dni/${dni}`)
    return response.data
  },

  // Crear o actualizar cliente
  guardarCliente: async (data) => {
    if (data.id) {
      const response = await api.put(`/clientes/${data.id}`, data)
      return response.data
    } else {
      const response = await api.post('/clientes', data)
      return response.data
    }
  },

  // Listar clientes
  getClientes: async (filtros = {}) => {
    const params = new URLSearchParams()
    if (filtros.busqueda) params.append('busqueda', filtros.busqueda)
    if (filtros.tipo) params.append('tipo', filtros.tipo)
    
    const response = await api.get(`/clientes?${params.toString()}`)
    return response.data
  }
}

export default clienteService
