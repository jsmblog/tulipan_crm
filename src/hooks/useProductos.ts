import { useCallback, useEffect, useState } from 'react'
import { productosService } from '../services/productos.service'
import type { Producto, ProductoFormulario } from '../types/dominio.types'

export const useProductos = () => {
  const [productos, setProductos] = useState<Producto[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const recargar = useCallback(async () => {
    setCargando(true)
    setError(null)
    try {
      const datos = await productosService.listar()
      setProductos(datos)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => {
    recargar()
  }, [recargar])

  const crearProducto = async (producto: ProductoFormulario) => {
    await productosService.crear(producto)
    await recargar()
  }

  const actualizarProducto = async (id: string, producto: Partial<ProductoFormulario>) => {
    await productosService.actualizar(id, producto)
    await recargar()
  }

  const eliminarProducto = async (id: string) => {
    await productosService.eliminar(id)
    await recargar()
  }

  return { productos, cargando, error, crearProducto, actualizarProducto, eliminarProducto, recargar }
}
