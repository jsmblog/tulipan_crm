import { supabase } from '../config/supabaseClient'

export const authService = {
  async iniciarSesion(correo: string, contrasena: string) {
    const { data, error } = await supabase.auth.signInWithPassword({ email: correo, password: contrasena })
    if (error) throw error
    return data
  },

  async cerrarSesion() {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  },

  async obtenerSesion() {
    const { data } = await supabase.auth.getSession()
    return data.session
  }
}
