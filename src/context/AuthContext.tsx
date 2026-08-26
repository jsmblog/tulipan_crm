import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../config/supabaseClient'

interface AuthContextValor {
  sesion: Session | null
  cargando: boolean
}

const AuthContext = createContext<AuthContextValor>({ sesion: null, cargando: true })

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [sesion, setSesion] = useState<Session | null>(null)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSesion(data.session)
      setCargando(false)
    })

    const { data: escucha } = supabase.auth.onAuthStateChange((_evento, nuevaSesion) => {
      setSesion(nuevaSesion)
    })

    return () => escucha.subscription.unsubscribe()
  }, [])

  return <AuthContext.Provider value={{ sesion, cargando }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
