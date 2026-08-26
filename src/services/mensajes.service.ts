import { supabase } from '../config/supabaseClient'
import type { Mensaje } from '../types/dominio.types'

export const mensajesService = {
  async listar(): Promise<Mensaje[]> {
    const { data, error } = await supabase.from('mensajes').select('*').order('creado_en', { ascending: false })
    if (error) throw error
    return data ?? []
  },

  async marcarAtendido(id: string, atendido: boolean): Promise<void> {
    const { error } = await supabase.from('mensajes').update({ atendido }).eq('id', id)
    if (error) throw error
  },

  async eliminar(id: string): Promise<void> {
    const { error } = await supabase.from('mensajes').delete().eq('id', id)
    if (error) throw error
  }
}
