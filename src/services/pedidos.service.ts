import { supabase } from '../config/supabaseClient'
import type { EstadoPedido, Pedido, PedidoFormulario } from '../types/dominio.types'

const seleccionCompleta = '*, cliente:clientes(id, nombre), pedido_items(*, producto:productos(id, nombre))'

export const pedidosService = {
  async listar(): Promise<Pedido[]> {
    const { data, error } = await supabase
      .from('pedidos')
      .select(seleccionCompleta)
      .order('creado_en', { ascending: false })
    if (error) throw error
    return (data as unknown as Pedido[]) ?? []
  },

  async crear(pedido: PedidoFormulario): Promise<Pedido> {
    const { data: pedidoCreado, error: errorPedido } = await supabase
      .from('pedidos')
      .insert({ cliente_id: pedido.cliente_id, estado: pedido.estado, notas: pedido.notas })
      .select()
      .single()
    if (errorPedido) throw errorPedido

    if (pedido.items.length > 0) {
      const items = pedido.items.map((item) => ({ ...item, pedido_id: pedidoCreado.id }))
      const { error: errorItems } = await supabase.from('pedido_items').insert(items)
      if (errorItems) throw errorItems
    }

    return pedidoCreado
  },

  async actualizarEstado(id: string, estado: EstadoPedido): Promise<void> {
    const { error } = await supabase.from('pedidos').update({ estado }).eq('id', id)
    if (error) throw error
  },

  async eliminar(id: string): Promise<void> {
    const { error } = await supabase.from('pedidos').delete().eq('id', id)
    if (error) throw error
  }
}
