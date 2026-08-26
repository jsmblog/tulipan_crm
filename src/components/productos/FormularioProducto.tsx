import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { storageService } from '../../services/storage.service'
import type { CategoriaProducto, Producto, ProductoFormulario } from '../../types/dominio.types'

interface FormularioProductoProps {
  productoInicial?: Producto
  onGuardar: (producto: ProductoFormulario) => Promise<void>
  onCancelar: () => void
}

const categorias: CategoriaProducto[] = ['amigurumi', 'cartera', 'bolso', 'accesorio', 'prenda']

const FormularioProducto = ({ productoInicial, onGuardar, onCancelar }: FormularioProductoProps) => {
  const [guardando, setGuardando] = useState(false)
  const [archivoImagen, setArchivoImagen] = useState<File | null>(null)
  const [previsualizacion, setPrevisualizacion] = useState<string | null>(productoInicial?.imagen_url ?? null)
  const [nombreArchivo, setNombreArchivo] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const manejarCambioImagen = (evento: ChangeEvent<HTMLInputElement>) => {
    const archivo = evento.target.files?.[0]
    if (!archivo) return
    setArchivoImagen(archivo)
    setPrevisualizacion(URL.createObjectURL(archivo))
    setNombreArchivo(archivo.name)
  }

  const manejarEnvio = async (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    const datos = new FormData(evento.currentTarget)
    setGuardando(true)
    setError(null)
    try {
      let imagen_url = productoInicial?.imagen_url ?? null

      if (archivoImagen) {
        imagen_url = await storageService.subirImagen(archivoImagen)
      }

      await onGuardar({
        nombre: String(datos.get('nombre')),
        categoria: datos.get('categoria') as CategoriaProducto,
        descripcion: String(datos.get('descripcion') || ''),
        precio: Number(datos.get('precio')),
        stock: Number(datos.get('stock')),
        destacado: datos.get('destacado') === 'on',
        imagen_url
      })
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setGuardando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={manejarEnvio}>
      <div className="campo">
        <label htmlFor="nombre">Nombre</label>
        <input id="nombre" name="nombre" defaultValue={productoInicial?.nombre} required />
      </div>
      <div className="fila-campos">
        <div className="campo">
          <label htmlFor="categoria">Categoría</label>
          <select id="categoria" name="categoria" defaultValue={productoInicial?.categoria ?? 'amigurumi'} required>
            {categorias.map((categoria) => (
              <option key={categoria} value={categoria}>
                {categoria}
              </option>
            ))}
          </select>
        </div>
        <div className="campo">
          <label htmlFor="precio">Precio</label>
          <input id="precio" name="precio" type="number" step="0.01" min="0" defaultValue={productoInicial?.precio ?? 0} required />
        </div>
      </div>
      <div className="fila-campos">
        <div className="campo">
          <label htmlFor="stock">Stock</label>
          <input id="stock" name="stock" type="number" min="0" defaultValue={productoInicial?.stock ?? 0} required />
        </div>
        <div className="campo">
          <label htmlFor="destacado">Destacado</label>
          <label className="campo-checkbox" htmlFor="destacado">
            <input id="destacado" name="destacado" type="checkbox" defaultChecked={productoInicial?.destacado} />
            <span>Mostrar como destacado</span>
          </label>
        </div>
      </div>
      <div className="campo">
        <label htmlFor="descripcion">Descripción</label>
        <textarea id="descripcion" name="descripcion" rows={3} defaultValue={productoInicial?.descripcion ?? ''} />
      </div>
      <div className="campo">
        <label htmlFor="imagen">Imagen</label>
        <label className="zona-imagen" htmlFor="imagen">
          {previsualizacion ? (
            <img src={previsualizacion} alt="Previsualización" className="previsualizacion-imagen" />
          ) : (
            <div className="previsualizacion-imagen-vacia">Sin foto</div>
          )}
          <div className="zona-imagen-texto">
            <span className="zona-imagen-titulo">
              {nombreArchivo ?? 'Subir imagen del producto'}
            </span>
          </div>
          <input id="imagen" name="imagen" type="file" accept="image/*" onChange={manejarCambioImagen} />
        </label>
      </div>
      {error && <p className="mensaje-error">{error}</p>}
      <div className="formulario-acciones">
        <button type="button" className="boton boton-secundario" onClick={onCancelar}>
          Cancelar
        </button>
        <button type="submit" className="boton boton-primario" disabled={guardando}>
          {guardando ? 'Guardando...' : 'Guardar'}
        </button>
      </div>
    </form>
  )
}

export default FormularioProducto