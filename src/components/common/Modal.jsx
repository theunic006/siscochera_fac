const Modal = ({ isOpen, onClose, title, children, size = 'md', actions }) => {
  const sizes = {
    sm: 'modal-box w-11/12 max-w-md',
    md: 'modal-box w-11/12 max-w-2xl',
    lg: 'modal-box w-11/12 max-w-5xl',
    full: 'modal-box w-11/12 max-w-7xl'
  }

  if (!isOpen) return null

  return (
    <dialog className="modal modal-open">
      <div className={sizes[size]}>
        <form method="dialog">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          >
            ✕
          </button>
        </form>
        
        {title && (
          <h3 className="font-bold text-lg mb-4">{title}</h3>
        )}
        
        <div className="py-4">
          {children}
        </div>
        
        {actions && (
          <div className="modal-action">
            {actions}
          </div>
        )}
      </div>
      <form method="dialog" className="modal-backdrop">
        <button type="button" onClick={onClose}>close</button>
      </form>
    </dialog>
  )
}

export default Modal
