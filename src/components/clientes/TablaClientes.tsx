import type { Cliente } from '../../types/dominio.types'
import EstadoVacio from '../ui/EstadoVacio'

interface TablaClientesProps {
  clientes: Cliente[]
  onEditar: (cliente: Cliente) => void
  onEliminar: (cliente: Cliente) => void
}

const TablaClientes = ({ clientes, onEditar, onEliminar }: TablaClientesProps) => {
  if (clientes.length === 0) {
    return <EstadoVacio mensaje="Todavía no has registrado clientes." />
  }

  return (
    <table className="tabla">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Correo</th>
          <th>Teléfono</th>
          <th>Dirección</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {clientes.map((cliente) => (
          <tr key={cliente.id}>
            <td>{cliente.nombre}</td>
            <td>{cliente.correo || '—'}</td>
            <td>{cliente.telefono || '—'}</td>
            <td>{cliente.direccion || '—'}</td>
            <td>
              <div className="acciones-fila">
                <button className="boton boton-secundario boton-pequeno" onClick={() => onEditar(cliente)}>
                  Editar
                </button>
                <button className="boton boton-peligro boton-pequeno" onClick={() => onEliminar(cliente)}>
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

export default TablaClientes
