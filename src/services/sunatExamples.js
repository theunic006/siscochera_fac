/**
 * EJEMPLOS DE USO - API SUNAT
 * Documentación completa: https://docs.apisunat.pe/
 */

import sunatService from './sunatService'

// ============================================
// CONFIGURACIÓN INICIAL
// ============================================

/**
 * Paso 1: Configurar el token de API SUNAT
 * El token ya está configurado por defecto en el sistema
 */
export const configurarAPIToken = () => {
  // Token configurado (ya incluido en el servicio)
  const token = '344.wUlqHz28sGiuYodfeqnnSsU7HX45wtLEUMi2IVQvyMa5GUpbc2THOu9zTSb8wJdYgTWybPmLMh7TwoMQeKbljfNKWgvdKUMUObQUFwtGcQ4tGO2Ns5t1fH27'
  sunatService.setToken(token)
  
  // Configurar ambiente (test o production)
  sunatService.setEnvironment('test')
  
  console.log('✅ Token configurado correctamente')
}

// ============================================
// EJEMPLO 1: EMITIR FACTURA SIMPLE
// ============================================

export const ejemploFacturaSimple = async () => {
  const facturaData = sunatService.buildFacturaSimple({
    serie: 'F001',
    numero: 123,
    fecha_de_emision: '2024-10-25',
    fecha_de_vencimiento: '2024-11-25',
    
    // Cliente
    cliente_tipo_de_documento: sunatService.TIPOS_DOCUMENTO.RUC,
    cliente_numero_de_documento: '20123456789',
    cliente_denominacion: 'EMPRESA EJEMPLO SAC',
    cliente_direccion: 'AV. PRINCIPAL 123 - LIMA',
    cliente_email: 'cliente@ejemplo.com',
    
    // Items
    items: [
      {
        descripcion: 'Servicio de Estacionamiento - Mes Completo',
        cantidad: '1',
        valor_unitario: '84.75',
        precio_unitario: '100.00',
        porcentaje_igv: '18',
        codigo_tipo_afectacion_igv: sunatService.TIPOS_AFECTACION_IGV.GRAVADO
      },
      {
        descripcion: 'Servicio de Lavado de Auto',
        cantidad: '2',
        valor_unitario: '42.37',
        precio_unitario: '50.00',
        porcentaje_igv: '18',
        codigo_tipo_afectacion_igv: sunatService.TIPOS_AFECTACION_IGV.GRAVADO
      }
    ],
    
    // Totales
    total_gravada: '169.49',
    total_igv: '30.51',
    total: '200.00',
    
    // Opcionales
    observaciones: 'Pago mensual de cochera',
    orden_compra: 'OC-2024-001'
  })
  
  const resultado = await sunatService.emitirFactura(facturaData)
  
  if (resultado.success) {
    console.log('✅ Factura emitida:', resultado.data)
    console.log('📄 Hash:', resultado.data.payload.hash)
    console.log('📥 XML:', resultado.data.payload.xml)
    console.log('📥 CDR:', resultado.data.payload.cdr)
    console.log('📄 PDF A4:', resultado.data.payload.pdf.a4)
    console.log('🎫 PDF Ticket:', resultado.data.payload.pdf.ticket)
  } else {
    console.error('❌ Error:', resultado.message)
  }
  
  return resultado
}

// ============================================
// EJEMPLO 2: EMITIR BOLETA ELECTRÓNICA
// ============================================

export const ejemploBoletaElectronica = async () => {
  const boletaData = sunatService.buildBoletaSimple({
    serie: 'B001',
    numero: 456,
    fecha_de_emision: '2024-10-25',
    
    // Cliente (puede ser DNI o sin identificación)
    cliente_tipo_de_documento: sunatService.TIPOS_DOCUMENTO.DNI,
    cliente_numero_de_documento: '12345678',
    cliente_denominacion: 'Juan Pérez García',
    cliente_direccion: 'Jr. Los Olivos 456 - San Isidro',
    
    // Items
    items: [
      {
        unidad_de_medida: sunatService.UNIDADES_MEDIDA.HORA,
        descripcion: 'Estacionamiento por horas',
        cantidad: '3',
        valor_unitario: '4.24',
        precio_unitario: '5.00',
        porcentaje_igv: '18',
        codigo_tipo_afectacion_igv: sunatService.TIPOS_AFECTACION_IGV.GRAVADO
      }
    ],
    
    // Totales
    total_gravada: '12.71',
    total_igv: '2.29',
    total: '15.00'
  })
  
  const resultado = await sunatService.emitirBoleta(boletaData)
  
  if (resultado.success) {
    console.log('✅ Boleta emitida:', resultado.data.message)
  } else {
    console.error('❌ Error:', resultado.message)
  }
  
  return resultado
}

// ============================================
// EJEMPLO 3: EMITIR NOTA DE CRÉDITO
// ============================================

export const ejemploNotaCredito = async () => {
  const notaCreditoData = sunatService.buildNotaCredito({
    serie: 'F001',
    numero: 1,
    fecha_de_emision: '2024-10-25',
    
    // Cliente
    cliente_tipo_de_documento: sunatService.TIPOS_DOCUMENTO.RUC,
    cliente_numero_de_documento: '20123456789',
    cliente_denominacion: 'EMPRESA EJEMPLO SAC',
    cliente_direccion: 'AV. PRINCIPAL 123 - LIMA',
    
    // Motivo
    nota_credito_codigo_tipo: sunatService.MOTIVOS_NOTA_CREDITO.DESCUENTO_GLOBAL,
    nota_credito_motivo: 'Descuento por cliente frecuente',
    
    // Factura que se modifica
    documento_afectado: {
      documento: 'factura',
      serie: 'F001',
      numero: 123
    },
    
    // Items (lo que se está descontando/devolviendo)
    items: [
      {
        unidad_de_medida: sunatService.UNIDADES_MEDIDA.SERVICIO,
        descripcion: 'Descuento mensual cliente VIP',
        cantidad: '1',
        valor_unitario: '42.37',
        precio_unitario: '50.00',
        porcentaje_igv: '18',
        codigo_tipo_afectacion_igv: sunatService.TIPOS_AFECTACION_IGV.GRAVADO
      }
    ],
    
    // Totales
    total_gravada: '42.37',
    total_igv: '7.63',
    total: '50.00'
  })
  
  const resultado = await sunatService.emitirNotaCredito(notaCreditoData)
  
  if (resultado.success) {
    console.log('✅ Nota de crédito emitida:', resultado.data.message)
  } else {
    console.error('❌ Error:', resultado.message)
  }
  
  return resultado
}

// ============================================
// EJEMPLO 4: EMITIR NOTA DE DÉBITO
// ============================================

export const ejemploNotaDebito = async () => {
  const notaDebitoData = sunatService.buildNotaDebito({
    serie: 'F001',
    numero: 2,
    fecha_de_emision: '2024-10-25',
    
    // Cliente
    cliente_tipo_de_documento: sunatService.TIPOS_DOCUMENTO.RUC,
    cliente_numero_de_documento: '20123456789',
    cliente_denominacion: 'EMPRESA EJEMPLO SAC',
    cliente_direccion: 'AV. PRINCIPAL 123 - LIMA',
    
    // Motivo
    nota_debito_codigo_tipo: sunatService.MOTIVOS_NOTA_DEBITO.AUMENTO_VALOR,
    nota_debito_motivo: 'Recargo por servicio adicional',
    
    // Factura que se modifica
    documento_afectado: {
      documento: 'factura',
      serie: 'F001',
      numero: 123
    },
    
    // Items (lo que se está aumentando)
    items: [
      {
        unidad_de_medida: sunatService.UNIDADES_MEDIDA.SERVICIO,
        descripcion: 'Recargo por servicio nocturno',
        cantidad: '1',
        valor_unitario: '25.42',
        precio_unitario: '30.00',
        porcentaje_igv: '18',
        codigo_tipo_afectacion_igv: sunatService.TIPOS_AFECTACION_IGV.GRAVADO
      }
    ],
    
    // Totales
    total_gravada: '25.42',
    total_igv: '4.58',
    total: '30.00'
  })
  
  const resultado = await sunatService.emitirNotaDebito(notaDebitoData)
  
  if (resultado.success) {
    console.log('✅ Nota de débito emitida:', resultado.data.message)
  } else {
    console.error('❌ Error:', resultado.message)
  }
  
  return resultado
}

// ============================================
// EJEMPLO 5: ANULAR COMPROBANTE
// ============================================

export const ejemploAnularComprobante = async () => {
  const anulacionData = sunatService.buildAnulacion({
    motivo: 'Error en la emisión del comprobante',
    documento_afectado: {
      documento: 'factura',
      serie: 'F001',
      numero: 100
    }
  })
  
  const resultado = await sunatService.anularComprobante(anulacionData)
  
  if (resultado.success) {
    console.log('✅ Comprobante anulado:', resultado.data.message)
    console.log('🎫 Ticket:', resultado.data.payload.ticket)
    console.log('📊 Estado:', resultado.data.payload.estado)
  } else {
    console.error('❌ Error:', resultado.message)
  }
  
  return resultado
}

// ============================================
// EJEMPLO 6: CONSULTAR CPE
// ============================================

export const ejemploConsultarCPE = async () => {
  const consultaData = {
    documento: 'factura',
    ruc_emisor: '20553300429',
    serie: 'FF01',
    numero: '2259'
  }
  
  const resultado = await sunatService.consultarCPE(consultaData)
  
  if (resultado.success) {
    const payload = resultado.data.payload
    console.log('✅ CPE encontrado')
    console.log('🏢 Emisor:', payload.razonSocial)
    console.log('👤 Cliente:', payload.nombreCliente)
    console.log('💰 Total:', payload.montoTotalGeneral, payload.simboloMoneda)
    console.log('📅 Fecha:', payload.fechaEmision)
    console.log('📋 Items:', payload.detalleComprobanteBean.length)
  } else {
    console.error('❌ Error:', resultado.message)
  }
  
  return resultado
}

// ============================================
// EJEMPLO 7: CONSULTAR DNI
// ============================================

export const ejemploConsultarDNI = async (dni = '12345678') => {
  const resultado = await sunatService.consultarDNI(dni)
  
  if (resultado.success) {
    console.log('✅ Persona encontrada')
    console.log('👤 Nombres:', resultado.data.nombres)
    console.log('👤 Apellidos:', resultado.data.apellidos)
    console.log('📄 DNI:', resultado.data.dni)
  } else {
    console.error('❌ Error:', resultado.message)
  }
  
  return resultado
}

// ============================================
// EJEMPLO 8: CONSULTAR RUC
// ============================================

export const ejemploConsultarRUC = async (ruc = '20123456789') => {
  const resultado = await sunatService.consultarRUC(ruc)
  
  if (resultado.success) {
    console.log('✅ Empresa encontrada')
    console.log('🏢 Razón Social:', resultado.data.razon_social)
    console.log('📄 RUC:', resultado.data.ruc)
    console.log('📍 Dirección:', resultado.data.direccion)
    console.log('📊 Estado:', resultado.data.estado)
    console.log('🏛️ Condición:', resultado.data.condicion)
  } else {
    console.error('❌ Error:', resultado.message)
  }
  
  return resultado
}

// ============================================
// EJEMPLO 9: VALIDAR CPE
// ============================================

export const ejemploValidarCPE = async () => {
  const validacionData = {
    ruc: '20123456789',
    tipo_comprobante: sunatService.TIPOS_COMPROBANTE.FACTURA,
    serie: 'F001',
    numero: '123',
    fecha_emision: '2024-10-25',
    monto: '200.00'
  }
  
  const resultado = await sunatService.validarCPE(validacionData)
  
  if (resultado.success) {
    console.log('✅ CPE válido')
    console.log('📊 Estado:', resultado.data.estado)
  } else {
    console.error('❌ Error:', resultado.message)
  }
  
  return resultado
}

// ============================================
// EJEMPLO 10: FACTURA PARA COCHERA
// ============================================

export const ejemploFacturaCochera = async (clienteData, periodoData) => {
  const facturaData = sunatService.buildFacturaSimple({
    serie: 'F001',
    numero: periodoData.numero,
    fecha_de_emision: new Date().toISOString().split('T')[0],
    fecha_de_vencimiento: periodoData.fecha_vencimiento,
    
    // Cliente
    cliente_tipo_de_documento: clienteData.tipo_documento,
    cliente_numero_de_documento: clienteData.numero_documento,
    cliente_denominacion: clienteData.nombre,
    cliente_direccion: clienteData.direccion,
    cliente_email: clienteData.email,
    
    // Items - Servicios de cochera
    items: [
      {
        descripcion: `Servicio de Estacionamiento - ${periodoData.mes}/${periodoData.año}`,
        cantidad: '1',
        valor_unitario: periodoData.valor_sin_igv,
        precio_unitario: periodoData.precio_con_igv,
        porcentaje_igv: '18',
        codigo_tipo_afectacion_igv: sunatService.TIPOS_AFECTACION_IGV.GRAVADO,
        unidad_de_medida: sunatService.UNIDADES_MEDIDA.SERVICIO
      }
    ],
    
    // Totales
    total_gravada: periodoData.valor_sin_igv,
    total_igv: periodoData.igv,
    total: periodoData.total,
    
    // Observaciones
    observaciones: `Cochera ${periodoData.numero_cochera} - Vehículo ${periodoData.placa}`
  })
  
  const resultado = await sunatService.emitirFactura(facturaData)
  return resultado
}

// ============================================
// UTILIDADES
// ============================================

/**
 * Calcular IGV (18%)
 */
export const calcularIGV = (valorSinIGV) => {
  const igv = (parseFloat(valorSinIGV) * 0.18).toFixed(2)
  return igv
}

/**
 * Calcular total con IGV
 */
export const calcularTotalConIGV = (valorSinIGV) => {
  const total = (parseFloat(valorSinIGV) * 1.18).toFixed(2)
  return total
}

/**
 * Calcular valor sin IGV desde precio con IGV
 */
export const calcularValorSinIGV = (precioConIGV) => {
  const valor = (parseFloat(precioConIGV) / 1.18).toFixed(2)
  return valor
}

/**
 * Formatear fecha para SUNAT (YYYY-MM-DD)
 */
export const formatearFechaSUNAT = (fecha) => {
  if (fecha instanceof Date) {
    return fecha.toISOString().split('T')[0]
  }
  return fecha
}

/**
 * Validar RUC
 */
export const validarRUC = (ruc) => {
  return /^\d{11}$/.test(ruc)
}

/**
 * Validar DNI
 */
export const validarDNI = (dni) => {
  return /^\d{8}$/.test(dni)
}

export default {
  configurarAPIToken,
  ejemploFacturaSimple,
  ejemploBoletaElectronica,
  ejemploNotaCredito,
  ejemploNotaDebito,
  ejemploAnularComprobante,
  ejemploConsultarCPE,
  ejemploConsultarDNI,
  ejemploConsultarRUC,
  ejemploValidarCPE,
  ejemploFacturaCochera,
  calcularIGV,
  calcularTotalConIGV,
  calcularValorSinIGV,
  formatearFechaSUNAT,
  validarRUC,
  validarDNI
}
