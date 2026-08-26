import type { Mensaje } from '../../types/dominio.types'
import EstadoVacio from '../ui/EstadoVacio'

interface TablaMensajesProps {
  mensajes: Mensaje[]
  onAlternarAtendido: (mensaje: Mensaje) => void
  onEliminar: (mensaje: Mensaje) => void
}

const TablaMensajes = ({ mensajes, onAlternarAtendido, onEliminar }: TablaMensajesProps) => {
  if (mensajes.length === 0) {
    return <EstadoVacio mensaje="No hay mensajes de contacto todavía." />
  }

  return (
    <table className="tabla">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Contacto</th>
          <th>Mensaje</th>
          <th>Estado</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {mensajes.map((mensaje) => (
          <tr key={mensaje.id}>
            <td>{mensaje.nombre}</td>
            <td>{mensaje.correo || mensaje.telefono || '—'}</td>
            <td>{mensaje.mensaje}</td>
            <td>
              <span className={`insignia ${mensaje.atendido ? 'insignia-entregado' : 'insignia-pendiente'}`}>
                {mensaje.atendido ? 'Atendido' : 'Pendiente'}
              </span>
            </td>
            <td>
              <div className="acciones-fila">
                <button className="boton boton-secundario boton-pequeno" onClick={() => onAlternarAtendido(mensaje)}>
                  {mensaje.atendido ? 'Marcar pendiente' : 'Marcar atendido'}
                </button>
                <button className="boton boton-peligro boton-pequeno" onClick={() => onEliminar(mensaje)}>
                  Eliminar
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default TablaMensajes
