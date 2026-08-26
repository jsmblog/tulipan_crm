import type { EstadoPedido, Pedido } from '../../types/dominio.types'
import InsigniaEstado from '../ui/InsigniaEstado'
import EstadoVacio from '../ui/EstadoVacio'

interface TablaPedidosProps {
  pedidos: Pedido[]
  onCambiarEstado: (pedido: Pedido, estado: EstadoPedido) => void
  onEliminar: (pedido: Pedido) => void
}

const estados: EstadoPedido[] = ['pendiente', 'en_proceso', 'enviado', 'entregado', 'cancelado']

const TablaPedidos = ({ pedidos, onCambiarEstado, onEliminar }: TablaPedidosProps) => {
  if (pedidos.length === 0) {
    return <EstadoVacio mensaje="Todavía no se han registrado pedidos." />
  }

  return (
    <table className="tabla">
      <thead>
        <tr>
          <th>Cliente</th>
          <th>Productos</th>
          <th>Total</th>
          <th>Estado</th>
          <th>Fecha</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {pedidos.map((pedido) => (
          <tr key={pedido.id}>
            <td>{pedido.cliente?.nombre ?? 'Sin cliente'}</td>
            <td>{pedido.pedido_items?.map((item) => item.producto?.nombre).filter(Boolean).join(', ') || '—'}</td>
            <td>${pedido.total.toFixed(2)}</td>
            <td>
              <select
                value={pedido.estado}
                onChange={(e) => onCambiarEstado(pedido, e.target.value as EstadoPedido)}
                style={{ border: 'none', background: 'transparent' }}
              >
                {estados.map((valor) => (
                  <option key={valor} value={valor}>
                    {valor}
                  </option>
                ))}
              </select>
              <InsigniaEstado valor={pedido.estado} etiqueta={pedido.estado} />
            </td>
            <td>{new Date(pedido.creado_en).toLocaleDateString('es-EC')}</td>
            <td>
              <button className="boton boton-peligro boton-pequeno" onClick={() => onEliminar(pedido)}>
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default TablaPedidos
