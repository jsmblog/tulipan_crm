import { useCallback, useEffect, useState } from 'react'
import { pedidosService } from '../services/pedidos.service'
import type { EstadoPedido, Pedido, PedidoFormulario } from '../types/dominio.types'

export const usePedidos = () => {
  const [pedidos, setPedidos] = useState<Pedido[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const recargar = useCallback(async () => {
    setCargando(true)
    setError(null)
    try {
      const datos = await pedidosService.listar()
      setPedidos(datos)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => {
    recargar()
  }, [recargar])

  const crearPedido = async (pedido: PedidoFormulario) => {
    await pedidosService.crear(pedido)
    await recargar()
  }

  const cambiarEstado = async (id: string, estado: EstadoPedido) => {
    await pedidosService.actualizarEstado(id, estado)
    await recargar()
  }

  const eliminarPedido = async (id: string) => {
    await pedidosService.eliminar(id)
    await recargar()
  }

  return { pedidos, cargando, error, crearPedido, cambiarEstado, eliminarPedido, recargar }
}
