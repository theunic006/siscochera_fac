import apiFacturacion from './apiFacturacion'

// Servicio para gestión de empresas
const empresaService = {
  // Obtener todas las empresas
  getEmpresas: async () => {
    const response = await apiFacturacion.get('/empresas')
    return response.data
  },

  // Obtener una empresa por ID
  getEmpresa: async (id) => {
    const response = await apiFacturacion.get(`/empresas/${id}`)
    return response.data
  },

  // Obtener empresa actual del usuario logueado
  getEmpresaActual: async (idEmpresa = 1) => {
    try {
      // Usa el ID proporcionado o por defecto 1
      const response = await apiFacturacion.get(`/empresas/${idEmpresa}`)
      return response.data
    } catch (error) {
      console.error('Error al obtener empresa actual:', error)
      // Si falla, retornar datos por defecto
      return {
        id_empresa: idEmpresa,
        ruc: 'N/A',
        razon_social: 'No configurado',
        estado: 0
      }
    }
  },

  // Crear nueva empresa
  createEmpresa: async (data) => {
    const response = await apiFacturacion.post('/empresas', data)
    return response.data
  },

  // Actualizar empresa
  updateEmpresa: async (id, data) => {
    const response = await apiFacturacion.put(`/empresas/${id}`, data)
    return response.data
  },

  // Eliminar empresa
  deleteEmpresa: async (id) => {
    const response = await apiFacturacion.delete(`/empresas/${id}`)
    return response.data
  }
}

export default empresaService
