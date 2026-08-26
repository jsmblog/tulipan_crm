import type { Cliente, Mensaje, Pedido, Producto } from '../../types/dominio.types'
import TarjetaMetrica from '../ui/TarjetaMetrica'

interface PanelMetricasProps {
  productos: Producto[]
  clientes: Cliente[]
  pedidos: Pedido[]
  mensajes: Mensaje[]
}

const PanelMetricas = ({ productos, clientes, pedidos, mensajes }: PanelMetricasProps) => {
  const ventasTotales = pedidos
    .filter((pedido) => pedido.estado !== 'cancelado')
    .reduce((acumulado, pedido) => acumulado + pedido.total, 0)

  const pedidosPendientes = pedidos.filter((pedido) => pedido.estado === 'pendiente').length
  const mensajesSinAtender = mensajes.filter((mensaje) => !mensaje.atendido).length

  return (
    <div className="rejilla-metricas">
      <TarjetaMetrica etiqueta="Ventas totales" valor={`$${ventasTotales.toFixed(2)}`} />
      <TarjetaMetrica etiqueta="Pedidos pendientes" valor={String(pedidosPendientes)} />
      <TarjetaMetrica etiqueta="Productos activos" valor={String(productos.length)} />
      <TarjetaMetrica etiqueta="Clientes registrados" valor={String(clientes.length)} />
      <TarjetaMetrica etiqueta="Mensajes sin atender" valor={String(mensajesSinAtender)} />
    </div>
  )
}

export default PanelMetricas
