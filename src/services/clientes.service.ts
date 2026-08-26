import { supabase } from '../config/supabaseClient'
import type { Cliente, ClienteFormulario } from '../types/dominio.types'

export const clientesService = {
  async listar(): Promise<Cliente[]> {
    const { data, error } = await supabase.from('clientes').select('*').order('creado_en', { ascending: false })
    if (error) throw error
    return data ?? []
  },

  async crear(cliente: ClienteFormulario): Promise<Cliente> {
    const { data, error } = await supabase.from('clientes').insert(cliente).select().single()
    if (error) throw error
    return data
  },

  async actualizar(id: string, cliente: Partial<ClienteFormulario>): Promise<Cliente> {
    const { data, error } = await supabase.from('clientes').update(cliente).eq('id', id).select().single()
    if (error) throw error
    return data
  },

  async eliminar(id: string): Promise<void> {
    const { error } = await supabase.from('clientes').delete().eq('id', id)
    if (error) throw error
  }
}
