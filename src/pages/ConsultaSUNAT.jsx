import { useState } from 'react'
import sunatService from '../services/sunatService'
import LoadingSpinner from '../components/common/LoadingSpinner'
import Alert from '../components/common/Alert'

const ConsultaSUNAT = () => {
  const [tipoBusqueda, setTipoBusqueda] = useState('ruc')
  const [documento, setDocumento] = useState('')
  const [loading, setLoading] = useState(false)
  const [resultado, setResultado] = useState(null)
  const [error, setError] = useState('')

  const buscar = async () => {
    if (!documento) {
      setError('Por favor ingresa un número de documento')
      return
    }

    // Validar formato
    if (tipoBusqueda === 'ruc' && documento.length !== 11) {
      setError('El RUC debe tener 11 dígitos')
      return
    }

    if (tipoBusqueda === 'dni' && documento.length !== 8) {
      setError('El DNI debe tener 8 dígitos')
      return
    }

    setLoading(true)
    setError('')
    setResultado(null)

    try {
      let result
      if (tipoBusqueda === 'ruc') {
        result = await sunatService.consultarRUC(documento)
      } else {
        result = await sunatService.consultarDNI(documento)
      }

      if (result.success) {
        setResultado(result.data)
      } else {
        setError(result.message || 'No se encontraron datos')
      }
    } catch (err) {
      setError('Error al consultar SUNAT')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const limpiar = () => {
    setDocumento('')
    setResultado(null)
    setError('')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">🔍 Consulta SUNAT</h1>
        <p className="text-base-content/70">
          Consulta datos de personas (DNI) y empresas (RUC) desde SUNAT
        </p>
      </div>

      {/* Formulario de búsqueda */}
      <div className="card bg-base-200">
        <div className="card-body">
          <h2 className="card-title">Buscar Documento</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Tipo de búsqueda */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Tipo de Documento</span>
              </label>
              <select
                className="select select-bordered"
                value={tipoBusqueda}
                onChange={(e) => {
                  setTipoBusqueda(e.target.value)
                  setDocumento('')
                  setResultado(null)
                  setError('')
                }}
                disabled={loading}
              >
                <option value="ruc">🏢 RUC (Empresa)</option>
                <option value="dni">👤 DNI (Persona)</option>
              </select>
            </div>

            {/* Número de documento */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">
                  Número de {tipoBusqueda.toUpperCase()}
                </span>
              </label>
              <input
                type="text"
                placeholder={tipoBusqueda === 'ruc' ? '20123456789' : '12345678'}
                className="input input-bordered"
                value={documento}
                onChange={(e) => setDocumento(e.target.value.replace(/\D/g, ''))}
                maxLength={tipoBusqueda === 'ruc' ? 11 : 8}
                disabled={loading}
                onKeyPress={(e) => e.key === 'Enter' && buscar()}
              />
              <label className="label">
                <span className="label-text-alt">
                  {tipoBusqueda === 'ruc' ? '11 dígitos' : '8 dígitos'}
                </span>
              </label>
            </div>

            {/* Botones */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold opacity-0">Acciones</span>
              </label>
              <div className="flex gap-2">
                <button
                  className="btn btn-primary flex-1"
                  onClick={buscar}
                  disabled={loading || !documento}
                >
                  {loading ? (
                    <>
                      <LoadingSpinner size="sm" />
                      <span>Buscando...</span>
                    </>
                  ) : (
                    <>
                      <span>🔍</span>
                      <span>Buscar</span>
                    </>
                  )}
                </button>
                <button
                  className="btn btn-ghost"
                  onClick={limpiar}
                  disabled={loading}
                >
                  🗑️
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Error */}
      {error && (
        <Alert type="error" message={error} onClose={() => setError('')} />
      )}

      {/* Resultado RUC */}
      {resultado && tipoBusqueda === 'ruc' && (
        <div className="card bg-base-200">
          <div className="card-body">
            <h2 className="card-title">
              🏢 Datos de la Empresa
              <div className="badge badge-success ml-2">Encontrado</div>
            </h2>

            <div className="space-y-4">
              {/* RUC */}
              <div>
                <label className="label">
                  <span className="label-text font-semibold">RUC</span>
                </label>
                <div className="text-2xl font-bold text-primary">{resultado.ruc}</div>
              </div>

              {/* Razón Social */}
              <div>
                <label className="label">
                  <span className="label-text font-semibold">Razón Social</span>
                </label>
                <div className="text-xl">{resultado.razon_social}</div>
              </div>

              {/* Dirección Fiscal */}
              <div>
                <label className="label">
                  <span className="label-text font-semibold">Dirección Fiscal</span>
                </label>
                <div className="flex items-start gap-2">
                  <span className="text-lg">📍</span>
                  <div className="text-lg">{resultado.direccion_fiscal || resultado.direccion}</div>
                </div>
              </div>
            </div>

            {/* JSON completo */}
            <div className="collapse collapse-arrow bg-base-100 mt-4">
              <input type="checkbox" />
              <div className="collapse-title font-medium">
                Ver JSON completo
              </div>
              <div className="collapse-content">
                <div className="mockup-code">
                  <pre><code>{JSON.stringify(resultado, null, 2)}</code></pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Resultado DNI */}
      {resultado && tipoBusqueda === 'dni' && (
        <div className="card bg-base-200">
          <div className="card-body">
            <h2 className="card-title">
              👤 Datos de la Persona
              <div className="badge badge-success ml-2">Encontrado</div>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Avatar */}
              <div className="flex flex-col items-center justify-center p-6">
                <div className="avatar placeholder mb-4">
                  <div className="bg-neutral text-neutral-content rounded-full w-32">
                    <span className="text-5xl">
                      {resultado.nombres?.charAt(0) || 'U'}
                      {(resultado.apellido_paterno?.charAt(0) || resultado.apellidos?.charAt(0)) || 'U'}
                    </span>
                  </div>
                </div>
                <div className="text-3xl font-bold text-center">
                  {resultado.nombre_completo || 
                   `${resultado.nombres || ''} ${resultado.apellido_paterno || ''} ${resultado.apellido_materno || ''}`.trim() ||
                   `${resultado.nombres || ''} ${resultado.apellidos || ''}`.trim()}
                </div>
                <div className="badge badge-lg badge-primary mt-2">
                  DNI: {resultado.dni}
                </div>
              </div>

              {/* Información */}
              <div className="space-y-4">
                <div>
                  <label className="label">
                    <span className="label-text font-semibold">Nombres</span>
                  </label>
                  <div className="text-xl">{resultado.nombres || 'No disponible'}</div>
                </div>

                {/* Apellido Paterno */}
                {resultado.apellido_paterno && (
                  <div>
                    <label className="label">
                      <span className="label-text font-semibold">Apellido Paterno</span>
                    </label>
                    <div className="text-xl">{resultado.apellido_paterno}</div>
                  </div>
                )}

                {/* Apellido Materno */}
                {resultado.apellido_materno && (
                  <div>
                    <label className="label">
                      <span className="label-text font-semibold">Apellido Materno</span>
                    </label>
                    <div className="text-xl">{resultado.apellido_materno}</div>
                  </div>
                )}

                {/* Apellidos (por si viene combinado) */}
                {resultado.apellidos && !resultado.apellido_paterno && (
                  <div>
                    <label className="label">
                      <span className="label-text font-semibold">Apellidos</span>
                    </label>
                    <div className="text-xl">{resultado.apellidos}</div>
                  </div>
                )}

                <div>
                  <label className="label">
                    <span className="label-text font-semibold">DNI</span>
                  </label>
                  <div className="text-2xl font-mono">{resultado.dni}</div>
                </div>

                {resultado.fecha_nacimiento && (
                  <div>
                    <label className="label">
                      <span className="label-text font-semibold">Fecha de Nacimiento</span>
                    </label>
                    <div>{resultado.fecha_nacimiento}</div>
                  </div>
                )}
              </div>
            </div>

            {/* JSON completo */}
            <div className="collapse collapse-arrow bg-base-100 mt-4">
              <input type="checkbox" />
              <div className="collapse-title font-medium">
                Ver JSON completo
              </div>
              <div className="collapse-content">
                <div className="mockup-code">
                  <pre><code>{JSON.stringify(resultado, null, 2)}</code></pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Información */}
      <div className="alert alert-info">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
        <div className="text-sm">
          <div className="font-bold">💡 Información</div>
          <div>• Los datos son consultados en tiempo real desde SUNAT</div>
          <div>• Token ya configurado y listo para usar</div>
          <div>• Puedes usar estos datos al crear facturas o boletas</div>
        </div>
      </div>
    </div>
  )
}

export default ConsultaSUNAT
