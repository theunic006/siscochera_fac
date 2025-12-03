import api from './api' // API de cochera2026
import apiFacturacion from './apiFacturacion' // API de factura2026

/**
 * Servicio que integra datos de empresas desde dos bases de datos:
 * - cochera2026.companies (https://api.garage-peru.shop/api/companies)
 * - factura2026.empresas (https://api.garage-peru.shop/apifactura/empresas)
 * Relacionadas por el campo RUC
 */
const empresaIntegradaService = {
  /**
   * Obtener empresa combinando datos de ambas bases de datos por RUC
   * @param {number} idCompany - ID de company en cochera2026
   * @returns {object} - Datos combinados de ambas tablas
   */
  getEmpresaIntegrada: async (idCompany) => {
    try {
      console.log(`🔍 Buscando empresa integrada para company_id: ${idCompany}`)
      
      // 1. Obtener datos de cochera2026.companies
      const companyResponse = await api.get(`/companies/${idCompany}`)
      const company = companyResponse.data
      
      console.log('📋 Company (cochera2026):', company)
      
      if (!company || !company.ruc) {
        throw new Error('Company no tiene RUC configurado')
      }
      
      // 2. Buscar empresa en factura2026.empresas por RUC
      const empresasResponse = await apiFacturacion.get('/empresas')
      const empresas = empresasResponse.data.data || empresasResponse.data
      
      console.log('📋 Empresas (factura2026):', empresas)
      
      // Buscar por RUC
      const empresaFacturacion = empresas.find(emp => emp.ruc === company.ruc)
      
      if (!empresaFacturacion) {
        console.warn(`⚠️ No se encontró empresa en factura2026 con RUC: ${company.ruc}`)
        // Retornar solo los datos de company
        return {
          ...company,
          id_empresa_facturacion: null,
          tiene_facturacion: false
        }
      }
      
      console.log('✅ Empresa integrada encontrada:', empresaFacturacion)
      
      // 3. Combinar datos de ambas tablas
      return {
        // Datos de cochera2026.companies
        id_company: company.id,
        company_name: company.name,
        company_ruc: company.ruc,
        company_address: company.address,
        
        // Datos de factura2026.empresas
        id_empresa_facturacion: empresaFacturacion.id_empresa,
        razon_social: empresaFacturacion.razon_social,
        nombre_comercial: empresaFacturacion.nombre_comercial,
        direccion: empresaFacturacion.direccion,
        ubigeo: empresaFacturacion.ubigeo,
        telefono: empresaFacturacion.telefono,
        email: empresaFacturacion.email,
        logo: empresaFacturacion.logo,
        usuario_sol: empresaFacturacion.usuario_sol,
        estado: empresaFacturacion.estado,
        
        // RUC compartido (campo de relación)
        ruc: company.ruc,
        
        // Indicador de integración
        tiene_facturacion: true,
        sincronizado: true
      }
      
    } catch (error) {
      console.error('❌ Error al obtener empresa integrada:', error)
      throw error
    }
  },

  /**
   * Obtener empresa de facturación usando el RUC de la company
   * @param {number} idCompany - ID de company en cochera2026
   * @returns {object} - Datos de empresas en factura2026
   */
  getEmpresaFacturacionByCompany: async (idCompany) => {
    try {
      // Obtener company
      const companyResponse = await api.get(`/companies/${idCompany}`)
      const company = companyResponse.data
      
      if (!company || !company.ruc) {
        throw new Error('Company no tiene RUC')
      }
      
      // Buscar empresa por RUC
      const empresasResponse = await apiFacturacion.get('/empresas')
      const empresas = empresasResponse.data.data || empresasResponse.data
      
      const empresaFacturacion = empresas.find(emp => emp.ruc === company.ruc)
      
      if (!empresaFacturacion) {
        return null
      }
      
      return empresaFacturacion
      
    } catch (error) {
      console.error('Error al obtener empresa de facturación:', error)
      return null
    }
  },

  /**
   * Obtener ID de empresa de facturación a partir del ID de company
   * @param {number} idCompany - ID de company en cochera2026
   * @returns {number|null} - ID de empresa en factura2026
   */
  getIdEmpresaFacturacion: async (idCompany) => {
    try {
      const empresa = await empresaIntegradaService.getEmpresaFacturacionByCompany(idCompany)
      return empresa?.id_empresa || null
    } catch (error) {
      console.error('Error al obtener ID de empresa facturación:', error)
      return null
    }
  },

  /**
   * Verificar si existe sincronización entre company y empresa
   * @param {number} idCompany - ID de company
   * @returns {boolean}
   */
  verificarSincronizacion: async (idCompany) => {
    try {
      const empresa = await empresaIntegradaService.getEmpresaFacturacionByCompany(idCompany)
      return empresa !== null
    } catch (error) {
      return false
    }
  },

  /**
   * Crear empresa en factura2026 desde company de cochera2026
   * @param {number} idCompany - ID de company
   * @returns {object} - Empresa creada
   */
  sincronizarEmpresa: async (idCompany) => {
    try {
      // Obtener datos de company
      const companyResponse = await api.get(`/companies/${idCompany}`)
      const company = companyResponse.data
      
      if (!company || !company.ruc) {
        throw new Error('Company no tiene RUC')
      }
      
      // Verificar si ya existe
      const existe = await empresaIntegradaService.verificarSincronizacion(idCompany)
      if (existe) {
        console.log('✅ La empresa ya está sincronizada')
        return await empresaIntegradaService.getEmpresaFacturacionByCompany(idCompany)
      }
      
      // Crear nueva empresa en factura2026
      const nuevaEmpresa = {
        ruc: company.ruc,
        razon_social: company.name || 'Sin nombre',
        nombre_comercial: company.name || 'Sin nombre',
        direccion: company.address || '',
        ubigeo: '150101', // Lima por defecto
        telefono: company.phone || '',
        email: company.email || '',
        usuario_sol: 'MODDATOS',
        clave_sol: 'MODDATOS',
        estado: 1
      }
      
      const response = await apiFacturacion.post('/empresas', nuevaEmpresa)
      console.log('✅ Empresa sincronizada exitosamente')
      
      return response.data
      
    } catch (error) {
      console.error('Error al sincronizar empresa:', error)
      throw error
    }
  }
}

export default empresaIntegradaService
