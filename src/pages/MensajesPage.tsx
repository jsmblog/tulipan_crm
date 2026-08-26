import { useMensajes } from '../hooks/useMensajes'
import TablaMensajes from '../components/mensajes/TablaMensajes'
import type { Mensaje } from '../types/dominio.types'

const MensajesPage = () => {
  const { mensajes, cargando, marcarAtendido, eliminarMensaje } = useMensajes()

  const manejarEliminar = async (mensaje: Mensaje) => {
    if (confirm('¿Eliminar este mensaje?')) {
      await eliminarMensaje(mensaje.id)
    }
  }

  return (
    <div>
      <div className="encabezado-pagina">
        <h2>Mensajes</h2>
      </div>
      <div className="panel">
        {cargando ? <p className="estado-vacio">Cargando...</p> : (
          <TablaMensajes
            mensajes={mensajes}
            onAlternarAtendido={(mensaje) => marcarAtendido(mensaje.id, !mensaje.atendido)}
            onEliminar={manejarEliminar}
          />
        )}
      </div>
    </div>
  )
}

export default MensajesPage
