import { useState } from 'react'
import type { Cliente, EstadoPedido, PedidoFormulario, PedidoItemFormulario, Producto } from '../../types/dominio.types'

interface FormularioPedidoProps {
  clientes: Cliente[]
  productos: Producto[]
  onGuardar: (pedido: PedidoFormulario) => Promise<void>
  onCancelar: () => void
}

const estados: EstadoPedido[] = ['pendiente', 'en_proceso', 'enviado', 'entregado', 'cancelado']

const crearItemVacio = (): PedidoItemFormulario => ({ producto_id: '', cantidad: 1, precio_unitario: 0 })

const FormularioPedido = ({ clientes, productos, onGuardar, onCancelar }: FormularioPedidoProps) => {
  const [clienteId, setClienteId] = useState('')
  const [estado, setEstado] = useState<EstadoPedido>('pendiente')
  const [notas, setNotas] = useState('')
  const [items, setItems] = useState<PedidoItemFormulario[]>([crearItemVacio()])
  const [guardando, setGuardando] = useState(false)

  const actualizarItem = (indice: number, cambios: Partial<PedidoItemFormulario>) => {
    setItems((actuales) => actuales.map((item, i) => (i === indice ? { ...item, ...cambios } : item)))
  }

  const manejarSeleccionProducto = (indice: number, productoId: string) => {
    const producto = productos.find((p) => p.id === productoId)
    actualizarItem(indice, { producto_id: productoId, precio_unitario: producto?.precio ?? 0 })
  }

  const agregarItem = () => setItems((actuales) => [...actuales, crearItemVacio()])

  const quitarItem = (indice: number) => setItems((actuales) => actuales.filter((_, i) => i !== indice))

  const total = items.reduce((acumulado, item) => acumulado + item.cantidad * item.precio_unitario, 0)

  const manejarEnvio = async () => {
    setGuardando(true)
    try {
      await onGuardar({
        cliente_id: clienteId,
        estado,
        notas,
        items: items.filter((item) => item.producto_id)
      })
    } finally {
      setGuardando(false)
    }
  }

  return (
    <div className="formulario">
      <div className="fila-campos">
        <div className="campo">
          <label htmlFor="cliente">Cliente</label>
          <select id="cliente" value={clienteId} onChange={(e) => setClienteId(e.target.value)} required>
            <option value="" disabled>
              Selecciona un cliente
            </option>
            {clientes.map((cliente) => (
              <option key={cliente.id} value={cliente.id}>
                {cliente.nombre}
              </option>
            ))}
          </select>
        </div>
        <div className="campo">
          <label htmlFor="estado">Estado</label>
          <select id="estado" value={estado} onChange={(e) => setEstado(e.target.value as EstadoPedido)}>
            {estados.map((valor) => (
              <option key={valor} value={valor}>
                {valor}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="campo">
        <label>Productos</label>
        <div className="lista-items-pedido">
          {items.map((item, indice) => (
            <div className="item-pedido" key={indice}>
              <select value={item.producto_id} onChange={(e) => manejarSeleccionProducto(indice, e.target.value)}>
                <option value="" disabled>
                  Producto
                </option>
                {productos.map((producto) => (
                  <option key={producto.id} value={producto.id}>
                    {producto.nombre}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min={1}
                value={item.cantidad}
                onChange={(e) => actualizarItem(indice, { cantidad: Number(e.target.value) })}
              />
              <input
                type="number"
                min={0}
                step="0.01"
                value={item.precio_unitario}
                onChange={(e) => actualizarItem(indice, { precio_unitario: Number(e.target.value) })}
              />
              <button type="button" className="item-pedido-quitar" onClick={() => quitarItem(indice)}>
                ✕
              </button>
            </div>
          ))}
        </div>
        <button type="button" className="boton boton-secundario boton-pequeno" onClick={agregarItem}>
          Agregar producto
        </button>
      </div>

      <div className="campo">
        <label htmlFor="notas">Notas</label>
        <textarea id="notas" rows={2} value={notas} onChange={(e) => setNotas(e.target.value)} />
      </div>

      <p>
        <strong>Total: ${total.toFixed(2)}</strong>
      </p>

      <div className="formulario-acciones">
        <button type="button" className="boton boton-secundario" onClick={onCancelar}>
          Cancelar
        </button>
        <button
          type="button"
          className="boton boton-primario"
          disabled={guardando || !clienteId || items.every((item) => !item.producto_id)}
          onClick={manejarEnvio}
        >
          {guardando ? 'Guardando...' : 'Crear pedido'}
        </button>
      </div>
    </div>
  )
}

export default FormularioPedido
