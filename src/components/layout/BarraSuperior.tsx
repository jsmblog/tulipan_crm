import { authService } from '../../services/auth.service'

interface BarraSuperiorProps {
  titulo: string
}

const BarraSuperior = ({ titulo }: BarraSuperiorProps) => {
  const manejarCierreSesion = async () => {
    await authService.cerrarSesion()
  }

  return (
    <header className="barra-superior">
      <h1 className="barra-superior-titulo">{titulo}</h1>
      <button className="boton boton-secundario boton-pequeno" onClick={manejarCierreSesion}>
        Cerrar sesión
      </button>
    </header>
  )
}

export default BarraSuperior
