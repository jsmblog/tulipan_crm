import type { ReactNode } from 'react'

interface ModalProps {
  titulo: string
  onCerrar: () => void
  children: ReactNode
}

const Modal = ({ titulo, onCerrar, children }: ModalProps) => {
  return (
    <div className="fondo-modal" onClick={onCerrar}>
      <div className="modal" onClick={(evento) => evento.stopPropagation()}>
        <div className="modal-encabezado">
          <h3>{titulo}</h3>
          <button className="modal-cerrar" onClick={onCerrar} aria-label="Cerrar">
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export default Modal
