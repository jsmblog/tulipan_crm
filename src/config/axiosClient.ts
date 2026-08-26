import axios from 'axios'
import { supabase } from './supabaseClient'

export const apiCliente = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
  headers: {
    'Content-Type': 'application/json'
  }
})

apiCliente.interceptors.request.use(async (configuracion) => {
  const { data } = await supabase.auth.getSession()
  const token = data.session?.access_token
  if (token) {
    configuracion.headers.Authorization = `Bearer ${token}`
  }
  return configuracion
})
