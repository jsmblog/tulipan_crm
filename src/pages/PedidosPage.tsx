import { useState } from 'react'
import { usePedidos } from '../hooks/usePedidos'
import { useClientes } from '../hooks/useClientes'
import { useProductos } from '../hooks/useProductos'
import TablaPedidos from '../components/pedidos/TablaPedidos'
import FormularioPedido from '../components/pedidos/FormularioPedido'
import Modal from '../components/ui/Modal'
import type { Pedido } from '../types/dominio.types'

const PedidosPage = () => {
  const { pedidos, cargando, crearPedido, cambiarEstado, eliminarPedido } = usePedidos()
  const { clientes } = useClientes()
  const { productos } = useProductos()
  const [modalAbierto, setModalAbierto] = useState(false)

  const manejarGuardar = async (datos: Parameters<typeof crearPedido>[0]) => {
    await crearPedido(datos)
    setModalAbierto(false)
  }

  const manejarEliminar = async (pedido: Pedido) => {
    if (confirm('¿Eliminar este pedido?')) {
      await eliminarPedido(pedido.id)
    }
  }

  return (
    <div>
      <div className="encabezado-pagina">
        <h2>Pedidos</h2>
        <button className="boton boton-primario" onClick={() => setModalAbierto(true)}>
          Nuevo pedido
        </button>
      </div>
      <div className="panel">
        {cargando ? <p className="estado-vacio">Cargando...</p> : (
          <TablaPedidos
            pedidos={pedidos}
            onCambiarEstado={(pedido, estado) => cambiarEstado(pedido.id, estado)}
            onEliminar={manejarEliminar}
          />
        )}
      </div>
      {modalAbierto && (
        <Modal titulo="Nuevo pedido" onCerrar={() => setModalAbierto(false)}>
          <FormularioPedido
            clientes={clientes}
            productos={productos}
            onGuardar={manejarGuardar}
            onCancelar={() => setModalAbierto(false)}
          />
        </Modal>
      )}
    </div>
  )
}

export default PedidosPage
