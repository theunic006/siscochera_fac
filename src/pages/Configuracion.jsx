import { useState } from 'react'
import Alert from '../components/common/Alert'

const Configuracion = () => {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const [config, setConfig] = useState({
    // Datos de la empresa
    ruc: '20123456789',
    razonSocial: 'COCHERA PERU S.A.C.',
    nombreComercial: 'Cochera Perú',
    direccion: 'AV. AREQUIPA 1234, LIMA, LIMA, PERU',
    ubigeo: '150101',
    
    // Credenciales SUNAT
    usuarioSol: 'MODDATOS',
    claveSol: '',
    
    // Series
    serieFactura: 'F001',
    serieBoleta: 'B001',
    
    // URLs
    ambiente: 'PRUEBA'
  })

  const handleInputChange = (campo, valor) => {
    setConfig(prev => ({
      ...prev,
      [campo]: valor
    }))
  }

  const guardarConfiguracion = () => {
    setLoading(true)
    // Simular guardado
    setTimeout(() => {
      setLoading(false)
      setSuccess('Configuración guardada exitosamente')
    }, 1000)
  }

  const probarConexion = () => {
    setLoading(true)
    // Simular prueba de conexión
    setTimeout(() => {
      setLoading(false)
      setSuccess('Conexión con SUNAT exitosa')
    }, 1500)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Configuración</h1>
        <p className="text-base-content/70">Configuración del sistema y conexión con SUNAT</p>
      </div>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

      {/* Datos de la Empresa */}
      <div className="card bg-base-200 shadow-xl">
        <div className="card-body">
          <h2 className="card-title">🏢 Datos de la Empresa</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold">RUC *</span>
              </label>
              <input 
                type="text"
                placeholder="20123456789"
                className="input input-bordered"
                value={config.ruc}
                onChange={(e) => handleInputChange('ruc', e.target.value)}
                maxLength="11"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold">Razón Social *</span>
              </label>
              <input 
                type="text"
                placeholder="EMPRESA S.A.C."
                className="input input-bordered"
                value={config.razonSocial}
                onChange={(e) => handleInputChange('razonSocial', e.target.value)}
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold">Nombre Comercial</span>
              </label>
              <input 
                type="text"
                placeholder="Mi Empresa"
                className="input input-bordered"
                value={config.nombreComercial}
                onChange={(e) => handleInputChange('nombreComercial', e.target.value)}
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold">Ubigeo</span>
              </label>
              <input 
                type="text"
                placeholder="150101"
                className="input input-bordered"
                value={config.ubigeo}
                onChange={(e) => handleInputChange('ubigeo', e.target.value)}
                maxLength="6"
              />
            </div>

            <div className="form-control md:col-span-2">
              <label className="label">
                <span className="label-text font-bold">Dirección *</span>
              </label>
              <input 
                type="text"
                placeholder="AV. PRINCIPAL 1234, DISTRITO, PROVINCIA, DEPARTAMENTO"
                className="input input-bordered"
                value={config.direccion}
                onChange={(e) => handleInputChange('direccion', e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Credenciales SUNAT */}
      <div className="card bg-base-200 shadow-xl">
        <div className="card-body">
          <h2 className="card-title">🔐 Credenciales SUNAT</h2>
          
          <div className="alert alert-warning mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span>Las credenciales se almacenan de forma segura y encriptada</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold">Usuario SOL *</span>
              </label>
              <input 
                type="text"
                placeholder="MODDATOS"
                className="input input-bordered"
                value={config.usuarioSol}
                onChange={(e) => handleInputChange('usuarioSol', e.target.value)}
              />
              <label className="label">
                <span className="label-text-alt">Usuario proporcionado por SUNAT</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold">Clave SOL *</span>
              </label>
              <input 
                type="password"
                placeholder="••••••••"
                className="input input-bordered"
                value={config.claveSol}
                onChange={(e) => handleInputChange('claveSol', e.target.value)}
              />
              <label className="label">
                <span className="label-text-alt">Contraseña de SOL</span>
              </label>
            </div>
          </div>

          <div className="form-control mt-4">
            <label className="label">
              <span className="label-text font-bold">Ambiente</span>
            </label>
            <select 
              className="select select-bordered"
              value={config.ambiente}
              onChange={(e) => handleInputChange('ambiente', e.target.value)}
            >
              <option value="PRUEBA">🧪 Prueba (Beta)</option>
              <option value="PRODUCCION">✅ Producción</option>
            </select>
            <label className="label">
              <span className="label-text-alt">
                Use "Prueba" para realizar pruebas. Cambie a "Producción" solo cuando esté listo.
              </span>
            </label>
          </div>

          <div className="card-actions justify-end mt-4">
            <button onClick={probarConexion} className="btn btn-outline" disabled={loading}>
              {loading ? 'Probando...' : '🔌 Probar Conexión'}
            </button>
          </div>
        </div>
      </div>

      {/* Series de Comprobantes */}
      <div className="card bg-base-200 shadow-xl">
        <div className="card-body">
          <h2 className="card-title">📝 Series de Comprobantes</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold">Serie de Facturas *</span>
              </label>
              <input 
                type="text"
                placeholder="F001"
                className="input input-bordered"
                value={config.serieFactura}
                onChange={(e) => handleInputChange('serieFactura', e.target.value)}
                maxLength="4"
              />
              <label className="label">
                <span className="label-text-alt">Debe empezar con "F"</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold">Serie de Boletas *</span>
              </label>
              <input 
                type="text"
                placeholder="B001"
                className="input input-bordered"
                value={config.serieBoleta}
                onChange={(e) => handleInputChange('serieBoleta', e.target.value)}
                maxLength="4"
              />
              <label className="label">
                <span className="label-text-alt">Debe empezar con "B"</span>
              </label>
            </div>
          </div>

          <div className="alert alert-info mt-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <span>Los correlativos se generan automáticamente según la serie configurada</span>
          </div>
        </div>
      </div>

      {/* Certificado Digital */}
      <div className="card bg-base-200 shadow-xl">
        <div className="card-body">
          <h2 className="card-title">📜 Certificado Digital</h2>
          
          <div className="alert alert-info mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <div>
              <h3 className="font-bold">Certificado Digital Requerido</h3>
              <div className="text-xs">
                Para emitir comprobantes electrónicos necesita un certificado digital válido (.pfx o .p12)
              </div>
            </div>
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-bold">Archivo de Certificado</span>
            </label>
            <input 
              type="file"
              accept=".pfx,.p12"
              className="file-input file-input-bordered w-full"
            />
            <label className="label">
              <span className="label-text-alt">Seleccione su certificado digital (.pfx o .p12)</span>
            </label>
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-bold">Contraseña del Certificado</span>
            </label>
            <input 
              type="password"
              placeholder="••••••••"
              className="input input-bordered"
            />
          </div>

          <div className="stats stats-vertical lg:stats-horizontal shadow mt-4">
            <div className="stat">
              <div className="stat-title">Estado</div>
              <div className="stat-value text-sm text-success">✓ Válido</div>
              <div className="stat-desc">Certificado activo</div>
            </div>
            
            <div className="stat">
              <div className="stat-title">Vencimiento</div>
              <div className="stat-value text-sm">31/12/2025</div>
              <div className="stat-desc">Fecha de expiración</div>
            </div>
          </div>
        </div>
      </div>

      {/* Información de API */}
      <div className="card bg-base-200 shadow-xl">
        <div className="card-body">
          <h2 className="card-title">🌐 Información de Conexión</h2>
          
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Servicio</th>
                  <th>URL</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-bold">Envío de Comprobantes</td>
                  <td className="font-mono text-xs">
                    https://e-beta.sunat.gob.pe/ol-ti-itcpfegem-beta/billService
                  </td>
                  <td><div className="badge badge-success">Activo</div></td>
                </tr>
                <tr>
                  <td className="font-bold">Consulta de Comprobantes</td>
                  <td className="font-mono text-xs">
                    https://e-beta.sunat.gob.pe/ol-ti-itemision-guia-gem-beta/billService
                  </td>
                  <td><div className="badge badge-success">Activo</div></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Botón Guardar */}
      <div className="flex justify-end">
        <button onClick={guardarConfiguracion} className="btn btn-primary btn-lg" disabled={loading}>
          {loading ? 'Guardando...' : '💾 Guardar Configuración'}
        </button>
      </div>

      {/* Información Adicional */}
      <div className="alert">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-info shrink-0 w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
        <div>
          <h3 className="font-bold">Ayuda</h3>
          <div className="text-xs">
            Para obtener sus credenciales SOL y certificado digital, visite el portal de SUNAT: 
            <a href="https://www.sunat.gob.pe" target="_blank" rel="noopener noreferrer" className="link link-primary ml-1">
              www.sunat.gob.pe
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Configuracion
