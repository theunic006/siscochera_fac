import { useState, useEffect } from 'react'
import sunatService from '../services/sunatService'
import sunatExamples from '../services/sunatExamples'
import Alert from '../components/common/Alert'
import LoadingSpinner from '../components/common/LoadingSpinner'

const PruebasSUNAT = () => {
  const [token, setToken] = useState('')
  const [ambiente, setAmbiente] = useState('test')
  const [loading, setLoading] = useState(false)
  const [resultado, setResultado] = useState(null)
  const [error, setError] = useState('')
  const [selectedTest, setSelectedTest] = useState('')

  // Cargar configuración guardada
  useEffect(() => {
    const savedToken = sunatService.getToken()
    const savedEnv = sunatService.getEnvironment()
    
    if (savedToken) setToken(savedToken)
    if (savedEnv) setAmbiente(savedEnv)
    
    // Mostrar mensaje de bienvenida con token configurado
    if (savedToken && savedToken.length > 50) {
      console.log('✅ Token SUNAT configurado y listo para usar')
    }
  }, [])

  // Guardar configuración
  const guardarConfiguracion = () => {
    if (!token) {
      setError('Por favor ingresa el token de API SUNAT')
      return
    }

    sunatService.setToken(token)
    sunatService.setEnvironment(ambiente)
    
    setError('')
    alert('✅ Configuración guardada correctamente')
  }

  // Ejecutar prueba
  const ejecutarPrueba = async (nombrePrueba) => {
    if (!sunatService.getToken()) {
      setError('Primero debes configurar el token de API SUNAT')
      return
    }

    setLoading(true)
    setError('')
    setResultado(null)
    setSelectedTest(nombrePrueba)

    try {
      let result
      
      switch (nombrePrueba) {
        case 'factura':
          result = await sunatExamples.ejemploFacturaSimple()
          break
        case 'boleta':
          result = await sunatExamples.ejemploBoletaElectronica()
          break
        case 'notaCredito':
          result = await sunatExamples.ejemploNotaCredito()
          break
        case 'notaDebito':
          result = await sunatExamples.ejemploNotaDebito()
          break
        case 'anular':
          result = await sunatExamples.ejemploAnularComprobante()
          break
        case 'consultarCPE':
          result = await sunatExamples.ejemploConsultarCPE()
          break
        case 'consultarDNI':
          result = await sunatExamples.ejemploConsultarDNI('12345678')
          break
        case 'consultarRUC':
          result = await sunatExamples.ejemploConsultarRUC('20123456789')
          break
        default:
          throw new Error('Prueba no encontrada')
      }

      setResultado(result)
      
      if (!result.success) {
        setError(result.message || 'Error en la prueba')
      }
    } catch (err) {
      setError(err.message || 'Error al ejecutar la prueba')
      console.error('Error:', err)
    } finally {
      setLoading(false)
    }
  }

  const pruebas = [
    { 
      id: 'factura', 
      nombre: 'Emitir Factura', 
      icon: '📄',
      descripcion: 'Prueba de emisión de factura electrónica'
    },
    { 
      id: 'boleta', 
      nombre: 'Emitir Boleta', 
      icon: '🎫',
      descripcion: 'Prueba de emisión de boleta electrónica'
    },
    { 
      id: 'notaCredito', 
      nombre: 'Nota de Crédito', 
      icon: '📉',
      descripcion: 'Prueba de emisión de nota de crédito'
    },
    { 
      id: 'notaDebito', 
      nombre: 'Nota de Débito', 
      icon: '📈',
      descripcion: 'Prueba de emisión de nota de débito'
    },
    { 
      id: 'anular', 
      nombre: 'Anular Comprobante', 
      icon: '❌',
      descripcion: 'Prueba de anulación de comprobante'
    },
    { 
      id: 'consultarCPE', 
      nombre: 'Consultar CPE', 
      icon: '🔍',
      descripcion: 'Consultar detalles de un comprobante'
    },
    { 
      id: 'consultarDNI', 
      nombre: 'Consultar DNI', 
      icon: '👤',
      descripcion: 'Consultar datos de persona por DNI'
    },
    { 
      id: 'consultarRUC', 
      nombre: 'Consultar RUC', 
      icon: '🏢',
      descripcion: 'Consultar datos de empresa por RUC'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">🧪 Pruebas API SUNAT</h1>
        <p className="text-base-content/70">
          Panel de pruebas para integración con API de Facturación Electrónica SUNAT
        </p>
        <a 
          href="https://docs.apisunat.pe/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="link link-primary text-sm"
        >
          📚 Ver documentación completa
        </a>
      </div>

      {/* Configuración */}
      <div className="card bg-base-200">
        <div className="card-body">
          <h2 className="card-title">⚙️ Configuración API</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Token */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Token de API SUNAT</span>
                <span className="label-text-alt badge badge-success">✅ Configurado</span>
              </label>
              <input
                type="password"
                placeholder="Token configurado"
                className="input input-bordered"
                value={token}
                onChange={(e) => setToken(e.target.value)}
              />
              <label className="label">
                <span className="label-text-alt text-success">
                  ✅ Token ya configurado - Listo para usar
                </span>
              </label>
            </div>

            {/* Ambiente */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Ambiente</span>
              </label>
              <select
                className="select select-bordered"
                value={ambiente}
                onChange={(e) => setAmbiente(e.target.value)}
              >
                <option value="test">🧪 Sandbox (Pruebas)</option>
                <option value="production">🚀 Producción</option>
              </select>
              <label className="label">
                <span className="label-text-alt">
                  {ambiente === 'test' 
                    ? '🔵 Usando ambiente de pruebas' 
                    : '🔴 ¡CUIDADO! Ambiente de producción'
                  }
                </span>
              </label>
            </div>
          </div>

          <div className="card-actions justify-end mt-4">
            <button 
              className="btn btn-primary"
              onClick={guardarConfiguracion}
            >
              💾 Guardar Configuración
            </button>
          </div>
        </div>
      </div>

      {/* Alertas */}
      {error && (
        <Alert 
          type="error" 
          message={error} 
          onClose={() => setError('')}
        />
      )}

      {/* Grid de Pruebas */}
      <div>
        <h2 className="text-2xl font-bold mb-4">🎯 Pruebas Disponibles</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {pruebas.map((prueba) => (
            <div 
              key={prueba.id}
              className={`card bg-base-200 hover:bg-base-300 cursor-pointer transition-all ${
                selectedTest === prueba.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => !loading && ejecutarPrueba(prueba.id)}
            >
              <div className="card-body items-center text-center p-4">
                <div className="text-5xl mb-2">{prueba.icon}</div>
                <h3 className="font-bold text-sm">{prueba.nombre}</h3>
                <p className="text-xs text-base-content/70">{prueba.descripcion}</p>
                
                {loading && selectedTest === prueba.id && (
                  <LoadingSpinner size="sm" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Resultado */}
      {resultado && (
        <div className="card bg-base-200">
          <div className="card-body">
            <h2 className="card-title">
              {resultado.success ? '✅ Resultado Exitoso' : '❌ Error en la Prueba'}
            </h2>
            
            <div className="mockup-code">
              <pre data-prefix="$">
                <code>{JSON.stringify(resultado, null, 2)}</code>
              </pre>
            </div>

            {/* Detalles específicos según el tipo de resultado */}
            {resultado.success && resultado.data?.payload && (
              <div className="stats stats-vertical lg:stats-horizontal shadow mt-4">
                {resultado.data.payload.hash && (
                  <div className="stat">
                    <div className="stat-title">Hash</div>
                    <div className="stat-value text-sm break-all">
                      {resultado.data.payload.hash.substring(0, 20)}...
                    </div>
                  </div>
                )}
                
                {resultado.data.payload.estado && (
                  <div className="stat">
                    <div className="stat-title">Estado</div>
                    <div className="stat-value text-2xl">
                      {resultado.data.payload.estado}
                    </div>
                  </div>
                )}

                {resultado.data.payload.xml && (
                  <div className="stat">
                    <div className="stat-title">Archivos</div>
                    <div className="stat-actions">
                      <a 
                        href={resultado.data.payload.xml} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-primary"
                      >
                        📥 XML
                      </a>
                      {resultado.data.payload.pdf?.a4 && (
                        <a 
                          href={resultado.data.payload.pdf.a4} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="btn btn-sm btn-secondary ml-2"
                        >
                          📄 PDF
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Información de Códigos SUNAT */}
      <div className="collapse collapse-arrow bg-base-200">
        <input type="checkbox" />
        <div className="collapse-title text-xl font-medium">
          📋 Códigos y Catálogos SUNAT
        </div>
        <div className="collapse-content">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Tipos de Documento */}
            <div>
              <h3 className="font-bold mb-2">Tipos de Documento</h3>
              <ul className="text-sm space-y-1">
                <li>• DNI: {sunatService.TIPOS_DOCUMENTO.DNI}</li>
                <li>• RUC: {sunatService.TIPOS_DOCUMENTO.RUC}</li>
                <li>• Carnet Extranjería: {sunatService.TIPOS_DOCUMENTO.CARNET_EXTRANJERIA}</li>
                <li>• Pasaporte: {sunatService.TIPOS_DOCUMENTO.PASAPORTE}</li>
              </ul>
            </div>

            {/* Tipos de Afectación IGV */}
            <div>
              <h3 className="font-bold mb-2">Tipos de Afectación IGV</h3>
              <ul className="text-sm space-y-1">
                <li>• Gravado: {sunatService.TIPOS_AFECTACION_IGV.GRAVADO}</li>
                <li>• Exonerado: {sunatService.TIPOS_AFECTACION_IGV.EXONERADO}</li>
                <li>• Inafecto: {sunatService.TIPOS_AFECTACION_IGV.INAFECTO}</li>
                <li>• Gratuito: {sunatService.TIPOS_AFECTACION_IGV.GRATUITO}</li>
              </ul>
            </div>

            {/* Unidades de Medida */}
            <div>
              <h3 className="font-bold mb-2">Unidades de Medida</h3>
              <ul className="text-sm space-y-1">
                <li>• Unidad: {sunatService.UNIDADES_MEDIDA.UNIDAD}</li>
                <li>• Kilogramo: {sunatService.UNIDADES_MEDIDA.KILOGRAMO}</li>
                <li>• Servicio: {sunatService.UNIDADES_MEDIDA.SERVICIO}</li>
                <li>• Hora: {sunatService.UNIDADES_MEDIDA.HORA}</li>
              </ul>
            </div>

            {/* Monedas */}
            <div>
              <h3 className="font-bold mb-2">Monedas</h3>
              <ul className="text-sm space-y-1">
                <li>• Soles: {sunatService.MONEDAS.SOLES}</li>
                <li>• Dólares: {sunatService.MONEDAS.DOLARES}</li>
                <li>• Euros: {sunatService.MONEDAS.EUROS}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Calculadora IGV */}
      <div className="card bg-base-200">
        <div className="card-body">
          <h2 className="card-title">🧮 Calculadora de IGV (18%)</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Valor sin IGV</span>
              </label>
              <input
                type="number"
                placeholder="100.00"
                className="input input-bordered"
                onChange={(e) => {
                  const valor = e.target.value
                  if (valor) {
                    console.log('IGV:', sunatExamples.calcularIGV(valor))
                    console.log('Total:', sunatExamples.calcularTotalConIGV(valor))
                  }
                }}
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text">IGV (18%)</span>
              </label>
              <input
                type="text"
                className="input input-bordered"
                disabled
                placeholder="18.00"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text">Total con IGV</span>
              </label>
              <input
                type="text"
                className="input input-bordered"
                disabled
                placeholder="118.00"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PruebasSUNAT
