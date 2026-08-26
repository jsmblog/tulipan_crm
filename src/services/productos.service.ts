import { supabase } from '../config/supabaseClient'
import type { Producto, ProductoFormulario } from '../types/dominio.types'

export const productosService = {
  async listar(): Promise<Producto[]> {
    const { data, error } = await supabase.from('productos').select('*').order('creado_en', { ascending: false })
    if (error) throw error
    return data ?? []
  },

  async crear(producto: ProductoFormulario): Promise<Producto> {
    const { data, error } = await supabase.from('productos').insert(producto).select().single()
    if (error) throw error
    return data
  },

  async actualizar(id: string, producto: Partial<ProductoFormulario>): Promise<Producto> {
    const { data, error } = await supabase.from('productos').update(producto).eq('id', id).select().single()
    if (error) throw error
    return data
  },

  async eliminar(id: string): Promise<void> {
    const { error } = await supabase.from('productos').delete().eq('id', id)
    if (error) throw error
  }
}
