import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Cliente, ClienteFormulario } from '../../types/dominio.types'

interface FormularioClienteProps {
  clienteInicial?: Cliente
  onGuardar: (cliente: ClienteFormulario) => Promise<void>
  onCancelar: () => void
}

const FormularioCliente = ({ clienteInicial, onGuardar, onCancelar }: FormularioClienteProps) => {
  const [guardando, setGuardando] = useState(false)

  const manejarEnvio = async (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    const datos = new FormData(evento.currentTarget)
    setGuardando(true)
    try {
      await onGuardar({
        nombre: String(datos.get('nombre')),
        correo: String(datos.get('correo') || ''),
        telefono: String(datos.get('telefono') || ''),
        direccion: String(datos.get('direccion') || ''),
        notas: String(datos.get('notas') || '')
      })
    } finally {
      setGuardando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={manejarEnvio}>
      <div className="campo">
        <label htmlFor="nombre">Nombre</label>
        <input id="nombre" name="nombre" defaultValue={clienteInicial?.nombre} required />
      </div>
      <div className="fila-campos">
        <div className="campo">
          <label htmlFor="correo">Correo</label>
          <input id="correo" name="correo" type="email" defaultValue={clienteInicial?.correo ?? ''} />
        </div>
        <div className="campo">
          <label htmlFor="telefono">Teléfono</label>
          <input id="telefono" name="telefono" defaultValue={clienteInicial?.telefono ?? ''} />
        </div>
      </div>
      <div className="campo">
        <label htmlFor="direccion">Dirección</label>
        <input id="direccion" name="direccion" defaultValue={clienteInicial?.direccion ?? ''} />
      </div>
      <div className="campo">
        <label htmlFor="notas">Notas</label>
        <textarea id="notas" name="notas" rows={3} defaultValue={clienteInicial?.notas ?? ''} />
      </div>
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

export default FormularioCliente
