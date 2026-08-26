import { useProductos } from '../hooks/useProductos'
import { useClientes } from '../hooks/useClientes'
import { usePedidos } from '../hooks/usePedidos'
import { useMensajes } from '../hooks/useMensajes'
import PanelMetricas from '../components/dashboard/PanelMetricas'
import TablaPedidos from '../components/pedidos/TablaPedidos'

const DashboardPage = () => {
  const { productos } = useProductos()
  const { clientes } = useClientes()
  const { pedidos, cambiarEstado, eliminarPedido } = usePedidos()
  const { mensajes } = useMensajes()

  const pedidosRecientes = pedidos.slice(0, 5)

  return (
    <div>
      <PanelMetricas productos={productos} clientes={clientes} pedidos={pedidos} mensajes={mensajes} />
      <div className="encabezado-pagina">
        <h2>Pedidos recientes</h2>
      </div>
      <div className="panel">
        <TablaPedidos
          pedidos={pedidosRecientes}
          onCambiarEstado={(pedido, estado) => cambiarEstado(pedido.id, estado)}
          onEliminar={(pedido) => eliminarPedido(pedido.id)}
        />
      </div>
    </div>
  )
}

export default DashboardPage
