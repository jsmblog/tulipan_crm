import { useState } from 'react'
import { useClientes } from '../hooks/useClientes'
import TablaClientes from '../components/clientes/TablaClientes'
import FormularioCliente from '../components/clientes/FormularioCliente'
import Modal from '../components/ui/Modal'
import type { Cliente } from '../types/dominio.types'

const ClientesPage = () => {
  const { clientes, cargando, crearCliente, actualizarCliente, eliminarCliente } = useClientes()
  const [modalAbierto, setModalAbierto] = useState(false)
  const [clienteEditando, setClienteEditando] = useState<Cliente | undefined>(undefined)

  const abrirCreacion = () => {
    setClienteEditando(undefined)
    setModalAbierto(true)
  }

  const abrirEdicion = (cliente: Cliente) => {
    setClienteEditando(cliente)
    setModalAbierto(true)
  }

  const manejarGuardar = async (datos: Parameters<typeof crearCliente>[0]) => {
    if (clienteEditando) {
      await actualizarCliente(clienteEditando.id, datos)
    } else {
      await crearCliente(datos)
    }
    setModalAbierto(false)
  }

  const manejarEliminar = async (cliente: Cliente) => {
    if (confirm(`¿Eliminar a "${cliente.nombre}"?`)) {
      await eliminarCliente(cliente.id)
    }
  }

  return (
    <div>
      <div className="encabezado-pagina">
        <h2>Clientes</h2>
        <button className="boton boton-primario" onClick={abrirCreacion}>
          Nuevo cliente
        </button>
      </div>
      <div className="panel">
        {cargando ? <p className="estado-vacio">Cargando...</p> : (
          <TablaClientes clientes={clientes} onEditar={abrirEdicion} onEliminar={manejarEliminar} />
        )}
      </div>
      {modalAbierto && (
        <Modal titulo={clienteEditando ? 'Editar cliente' : 'Nuevo cliente'} onCerrar={() => setModalAbierto(false)}>
          <FormularioCliente
            clienteInicial={clienteEditando}
            onGuardar={manejarGuardar}
            onCancelar={() => setModalAbierto(false)}
          />
        </Modal>
      )}
    </div>
  )
}

export default ClientesPage
