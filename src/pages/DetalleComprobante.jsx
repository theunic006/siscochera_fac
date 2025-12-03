import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import comprobanteService from '../services/comprobanteService'
import LoadingSpinner from '../components/common/LoadingSpinner'
import Alert from '../components/common/Alert'
import ConfirmDialog from '../components/common/ConfirmDialog'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

const DetalleComprobante = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [comprobante, setComprobante] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showAnularDialog, setShowAnularDialog] = useState(false)
  const [motivoAnulacion, setMotivoAnulacion] = useState('')

  useEffect(() => {
    cargarComprobante()
  }, [id])

  const cargarComprobante = async () => {
    try {
      setLoading(true)
      const data = await comprobanteService.getComprobante(id)
      setComprobante(data)
    } catch (err) {
      setError('Error al cargar el comprobante')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const enviarSunat = async () => {
    try {
      setLoading(true)
      await comprobanteService.enviarSunat(id)
      setSuccess('Comprobante enviado a SUNAT exitosamente')
      await cargarComprobante()
    } catch (err) {
      setError('Error al enviar a SUNAT')
    } finally {
      setLoading(false)
    }
  }

  const anularComprobante = async () => {
    if (!motivoAnulacion.trim()) {
      setError('Debe ingresar un motivo de anulación')
      return
    }

    try {
      setLoading(true)
      await comprobanteService.anularComprobante(id, motivoAnulacion)
      setSuccess('Comprobante anulado exitosamente')
      await cargarComprobante()
    } catch (err) {
      setError('Error al anular el comprobante')
    } finally {
      setLoading(false)
      setShowAnularDialog(false)
    }
  }

  const descargarPDF = async () => {
    try {
      const blob = await comprobanteService.descargarPDF(id)
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${comprobante.numero_completo}.pdf`
      link.click()
      setSuccess('PDF descargado correctamente')
    } catch (err) {
      setError('Error al descargar el PDF')
    }
  }

  const descargarXML = async () => {
    try {
      const blob = await comprobanteService.descargarXML(id)
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${comprobante.numero_completo}.xml`
      link.click()
      setSuccess('XML descargado correctamente')
    } catch (err) {
      setError('Error al descargar el XML')
    }
  }

  const getBadgeEstado = (estado) => {
    const badges = {
      'BORRADOR': 'badge-ghost',
      'EMITIDO': 'badge-info',
      'ENVIADO': 'badge-warning',
      'ACEPTADO': 'badge-success',
      'RECHAZADO': 'badge-error',
      'ANULADO': 'badge-error'
    }
    return badges[estado] || 'badge-ghost'
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (!comprobante) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center">
          <p className="text-2xl mb-4">Comprobante no encontrado</p>
          <button onClick={() => navigate('/comprobantes')} className="btn btn-primary">
            Volver al Listado
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">{comprobante.tipo} {comprobante.numero_completo}</h1>
          <p className="text-base-content/70">Detalle del comprobante electrónico</p>
        </div>
        <button onClick={() => navigate('/comprobantes')} className="btn btn-ghost">
          ← Volver
        </button>
      </div>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

      {/* Estado y Acciones */}
      <div className="card bg-base-200 shadow-xl">
        <div className="card-body">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
            <div>
              <h2 className="text-xl font-bold mb-2">Estado del Comprobante</h2>
              <div className={`badge badge-lg ${getBadgeEstado(comprobante.estado)}`}>
                {comprobante.estado}
              </div>
              {comprobante.mensaje_sunat && (
                <p className="text-sm mt-2 text-base-content/70">
                  SUNAT: {comprobante.mensaje_sunat}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <button onClick={descargarPDF} className="btn btn-primary">
                📄 Descargar PDF
              </button>
              
              {comprobante.ruta_xml && (
                <button onClick={descargarXML} className="btn btn-outline">
                  📋 Descargar XML
                </button>
              )}

              {comprobante.estado === 'EMITIDO' && (
                <button onClick={enviarSunat} className="btn btn-success">
                  📤 Enviar a SUNAT
                </button>
              )}

              {comprobante.estado === 'ACEPTADO' && (
                <button 
                  onClick={() => setShowAnularDialog(true)} 
                  className="btn btn-error"
                >
                  ❌ Anular
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Datos del Comprobante */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Información General */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title">📋 Información General</h2>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="font-bold">Tipo:</span>
                <span>{comprobante.tipo}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold">Número:</span>
                <span className="font-mono">{comprobante.numero_completo}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold">Fecha Emisión:</span>
                <span>
                  {format(new Date(comprobante.fecha_emision), 'dd/MM/yyyy HH:mm', { locale: es })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold">Moneda:</span>
                <span>{comprobante.moneda}</span>
              </div>
              {comprobante.hash_cpe && (
                <div className="flex justify-between">
                  <span className="font-bold">Hash CPE:</span>
                  <span className="font-mono text-xs truncate">{comprobante.hash_cpe}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Datos del Cliente */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title">👤 Datos del Cliente</h2>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="font-bold">Documento:</span>
                <span>{comprobante.cliente?.numero_documento}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold">Nombre:</span>
                <span>{comprobante.cliente?.nombre_completo}</span>
              </div>
              {comprobante.cliente?.direccion && (
                <div className="flex justify-between">
                  <span className="font-bold">Dirección:</span>
                  <span className="text-right">{comprobante.cliente.direccion}</span>
                </div>
              )}
              {comprobante.cliente?.email && (
                <div className="flex justify-between">
                  <span className="font-bold">Email:</span>
                  <span>{comprobante.cliente.email}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Detalle de Items */}
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title">📦 Detalle del Comprobante</h2>
          
          <div className="overflow-x-auto">
            <table className="table table-zebra">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Descripción</th>
                  <th className="text-right">Cantidad</th>
                  <th className="text-right">P. Unitario</th>
                  <th className="text-right">Subtotal</th>
                  <th className="text-right">IGV</th>
                  <th className="text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {comprobante.detalle && comprobante.detalle.map((item, index) => (
                  <tr key={index}>
                    <td>{item.item}</td>
                    <td>{item.descripcion}</td>
                    <td className="text-right">{item.cantidad}</td>
                    <td className="text-right">S/ {parseFloat(item.precio_unitario).toFixed(2)}</td>
                    <td className="text-right">S/ {parseFloat(item.subtotal).toFixed(2)}</td>
                    <td className="text-right">S/ {parseFloat(item.igv).toFixed(2)}</td>
                    <td className="text-right font-bold">S/ {parseFloat(item.total).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="font-bold text-lg">
                  <td colSpan="4" className="text-right">SUBTOTAL:</td>
                  <td className="text-right" colSpan="3">S/ {parseFloat(comprobante.subtotal).toFixed(2)}</td>
                </tr>
                <tr className="font-bold text-lg">
                  <td colSpan="4" className="text-right">IGV (18%):</td>
                  <td className="text-right" colSpan="3">S/ {parseFloat(comprobante.igv).toFixed(2)}</td>
                </tr>
                <tr className="font-bold text-2xl text-primary">
                  <td colSpan="4" className="text-right">TOTAL:</td>
                  <td className="text-right" colSpan="3">S/ {parseFloat(comprobante.total).toFixed(2)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>

      {/* Observaciones */}
      {comprobante.observaciones && (
        <div className="alert alert-info">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <div>
            <h3 className="font-bold">Observaciones</h3>
            <div className="text-xs">{comprobante.observaciones}</div>
          </div>
        </div>
      )}

      {/* Modal de Anulación */}
      {showAnularDialog && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg mb-4">Anular Comprobante</h3>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text">Motivo de Anulación *</span>
              </label>
              <textarea 
                className="textarea textarea-bordered h-24"
                placeholder="Ingrese el motivo de la anulación..."
                value={motivoAnulacion}
                onChange={(e) => setMotivoAnulacion(e.target.value)}
              ></textarea>
            </div>

            <div className="alert alert-warning mt-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>Esta acción no se puede deshacer. El comprobante será enviado a SUNAT para su anulación.</span>
            </div>

            <div className="modal-action">
              <button onClick={() => setShowAnularDialog(false)} className="btn btn-ghost">
                Cancelar
              </button>
              <button onClick={anularComprobante} className="btn btn-error">
                Confirmar Anulación
              </button>
            </div>
          </div>
          <div className="modal-backdrop" onClick={() => setShowAnularDialog(false)}></div>
        </div>
      )}
    </div>
  )
}

export default DetalleComprobante
