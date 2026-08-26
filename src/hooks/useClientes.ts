import { useCallback, useEffect, useState } from 'react'
import { clientesService } from '../services/clientes.service'
import type { Cliente, ClienteFormulario } from '../types/dominio.types'

export const useClientes = () => {
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const recargar = useCallback(async () => {
    setCargando(true)
    setError(null)
    try {
      const datos = await clientesService.listar()
      setClientes(datos)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => {
    recargar()
  }, [recargar])

  const crearCliente = async (cliente: ClienteFormulario) => {
    await clientesService.crear(cliente)
    await recargar()
  }

  const actualizarCliente = async (id: string, cliente: Partial<ClienteFormulario>) => {
    await clientesService.actualizar(id, cliente)
    await recargar()
  }

  const eliminarCliente = async (id: string) => {
    await clientesService.eliminar(id)
    await recargar()
  }

  return { clientes, cargando, error, crearCliente, actualizarCliente, eliminarCliente, recargar }
}
