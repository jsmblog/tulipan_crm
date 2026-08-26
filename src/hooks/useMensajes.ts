import { useCallback, useEffect, useState } from 'react'
import { mensajesService } from '../services/mensajes.service'
import type { Mensaje } from '../types/dominio.types'

export const useMensajes = () => {
  const [mensajes, setMensajes] = useState<Mensaje[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const recargar = useCallback(async () => {
    setCargando(true)
    setError(null)
    try {
      const datos = await mensajesService.listar()
      setMensajes(datos)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => {
    recargar()
  }, [recargar])

  const marcarAtendido = async (id: string, atendido: boolean) => {
    await mensajesService.marcarAtendido(id, atendido)
    await recargar()
  }

  const eliminarMensaje = async (id: string) => {
    await mensajesService.eliminar(id)
    await recargar()
  }

  return { mensajes, cargando, error, marcarAtendido, eliminarMensaje, recargar }
}
