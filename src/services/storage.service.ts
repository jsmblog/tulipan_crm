import { supabase } from '../config/supabaseClient'

const BUCKET = 'tulipan_bucket'

export const storageService = {
  async subirImagen(archivo: File): Promise<string> {
    const extension = archivo.name.split('.').pop()
    const nombreArchivo = `${crypto.randomUUID()}.${extension}`

    const { error } = await supabase.storage
      .from(BUCKET)
      .upload(nombreArchivo, archivo, {
        cacheControl: '3600',
        upsert: false
      })

    if (error) throw error

    const { data } = supabase.storage.from(BUCKET).getPublicUrl(nombreArchivo)
    return data.publicUrl
  },

  async eliminarImagen(urlImagen: string): Promise<void> {
    const nombreArchivo = urlImagen.split('/').pop()
    if (!nombreArchivo) return

    const { error } = await supabase.storage.from(BUCKET).remove([nombreArchivo])
    if (error) throw error
  }
}