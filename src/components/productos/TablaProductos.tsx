import type { Producto } from '../../types/dominio.types'
import EstadoVacio from '../ui/EstadoVacio'

interface TablaProductosProps {
  productos: Producto[]
  onEditar: (producto: Producto) => void
  onEliminar: (producto: Producto) => void
}

const TablaProductos = ({ productos, onEditar, onEliminar }: TablaProductosProps) => {
  if (productos.length === 0) {
    return <EstadoVacio mensaje="Todavía no has registrado productos." />
  }

  return (
    <div className="rejilla-productos">
      {productos.map((producto) => (
        <div key={producto.id} className="tarjeta-producto">
          <div className="tarjeta-producto-imagen">
            {producto.imagen_url ? (
              <img src={producto.imagen_url} alt={producto.nombre} loading="lazy" />
            ) : (
              <div className="tarjeta-producto-sin-imagen">Sin imagen</div>
            )}
            {producto.destacado && <span className="tarjeta-producto-destacado">Destacado</span>}
          </div>
          <div className="tarjeta-producto-cuerpo">
            <div className="tarjeta-producto-encabezado">
              <h3>{producto.nombre}</h3>
              <span className="tarjeta-producto-categoria">{producto.categoria}</span>
            </div>
            <div className="tarjeta-producto-info">
              <span className="tarjeta-producto-precio">${producto.precio.toFixed(2)}</span>
              <span className="tarjeta-producto-stock">Stock: {producto.stock}</span>
            </div>
            <div className="acciones-fila">
              <button className="boton boton-secundario boton-pequeno" onClick={() => onEditar(producto)}>
                Editar
              </button>
              <button className="boton boton-peligro boton-pequeno" onClick={() => onEliminar(producto)}>
                Eliminar
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default TablaProductos