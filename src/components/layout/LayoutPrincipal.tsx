import type { ReactNode } from 'react'
import BarraLateral from './BarraLateral'
import BarraSuperior from './BarraSuperior'

interface LayoutPrincipalProps {
  titulo: string
  children: ReactNode
}

const LayoutPrincipal = ({ titulo, children }: LayoutPrincipalProps) => {
  return (
    <div className="aplicacion">
      <BarraLateral />
      <div className="contenido-principal">
        <BarraSuperior titulo={titulo} />
        <div className="zona-paginas">{children}</div>
      </div>
    </div>
  )
}

export default LayoutPrincipal
