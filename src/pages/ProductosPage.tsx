import { useState } from 'react'
import { useProductos } from '../hooks/useProductos'
import TablaProductos from '../components/productos/TablaProductos'
import FormularioProducto from '../components/productos/FormularioProducto'
import Modal from '../components/ui/Modal'
import { storageService } from '../services/storage.service'
import type { Producto } from '../types/dominio.types'

const ProductosPage = () => {
  const { productos, cargando, crearProducto, actualizarProducto, eliminarProducto } = useProductos()
  const [modalAbierto, setModalAbierto] = useState(false)
  const [productoEditando, setProductoEditando] = useState<Producto | undefined>(undefined)

  const abrirCreacion = () => {
    setProductoEditando(undefined)
    setModalAbierto(true)
  }

  const abrirEdicion = (producto: Producto) => {
    setProductoEditando(producto)
    setModalAbierto(true)
  }

  const manejarGuardar = async (datos: Parameters<typeof crearProducto>[0]) => {
    if (productoEditando) {
      await actualizarProducto(productoEditando.id, datos)
    } else {
      await crearProducto(datos)
    }
    setModalAbierto(false)
  }

  const manejarEliminar = async (producto: Producto) => {
    if (confirm(`¿Eliminar "${producto.nombre}"?`)) {
      if (producto.imagen_url) {
        await storageService.eliminarImagen(producto.imagen_url)
      }
      await eliminarProducto(producto.id)
    }
  }

  return (
    <div>
      <div className="encabezado-pagina">
        <h2>Productos</h2>
        <button className="boton boton-primario" onClick={abrirCreacion}>
          Nuevo producto
        </button>
      </div>
      <div className="panel">
        {cargando ? <p className="estado-vacio">Cargando...</p> : (
          <TablaProductos productos={productos} onEditar={abrirEdicion} onEliminar={manejarEliminar} />
        )}
      </div>
      {modalAbierto && (
        <Modal titulo={productoEditando ? 'Editar producto' : 'Nuevo producto'} onCerrar={() => setModalAbierto(false)}>
          <FormularioProducto
            productoInicial={productoEditando}
            onGuardar={manejarGuardar}
            onCancelar={() => setModalAbierto(false)}
          />
        </Modal>
      )}
    </div>
  )
}

export default ProductosPage