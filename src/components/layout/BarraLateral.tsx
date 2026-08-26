import { NavLink } from 'react-router-dom'

const enlaces = [
  { destino: '/', etiqueta: 'Dashboard', icono: '📊' },
  { destino: '/productos', etiqueta: 'Productos', icono: '🧶' },
  { destino: '/clientes', etiqueta: 'Clientes', icono: '👤' },
  { destino: '/pedidos', etiqueta: 'Pedidos', icono: '🧾' },
  { destino: '/mensajes', etiqueta: 'Mensajes', icono: '💬' }
]

const BarraLateral = () => {
  return (
    <aside className="barra-lateral">
      <p className="barra-lateral-logo">Tulipán</p>
      <p className="barra-lateral-subtitulo">Panel administrativo</p>
      <nav className="barra-lateral-nav">
        {enlaces.map((enlace) => (
          <NavLink
            key={enlace.destino}
            to={enlace.destino}
            end={enlace.destino === '/'}
            className={({ isActive }) =>
              `barra-lateral-enlace ${isActive ? 'barra-lateral-enlace-activo' : ''}`
            }
          >
            <span>{enlace.icono}</span>
            <span>{enlace.etiqueta}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default BarraLateral
