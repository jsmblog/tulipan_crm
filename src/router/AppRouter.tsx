import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import LayoutPrincipal from '../components/layout/LayoutPrincipal'
import LoginPage from '../pages/LoginPage'
import DashboardPage from '../pages/DashboardPage'
import ProductosPage from '../pages/ProductosPage'
import ClientesPage from '../pages/ClientesPage'
import PedidosPage from '../pages/PedidosPage'
import MensajesPage from '../pages/MensajesPage'

const titulos: Record<string, string> = {
  '/': 'Dashboard',
  '/productos': 'Productos',
  '/clientes': 'Clientes',
  '/pedidos': 'Pedidos',
  '/mensajes': 'Mensajes'
}

const RutaProtegida = ({ children, titulo }: { children: JSX.Element; titulo: string }) => {
  const { sesion, cargando } = useAuth()

  if (cargando) return <p style={{ padding: 40 }}>Cargando...</p>
  if (!sesion) return <Navigate to="/ingresar" replace />

  return <LayoutPrincipal titulo={titulo}>{children}</LayoutPrincipal>
}

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/ingresar" element={<LoginPage />} />
      <Route path="/" element={<RutaProtegida titulo={titulos['/']}><DashboardPage /></RutaProtegida>} />
      <Route path="/productos" element={<RutaProtegida titulo={titulos['/productos']}><ProductosPage /></RutaProtegida>} />
      <Route path="/clientes" element={<RutaProtegida titulo={titulos['/clientes']}><ClientesPage /></RutaProtegida>} />
      <Route path="/pedidos" element={<RutaProtegida titulo={titulos['/pedidos']}><PedidosPage /></RutaProtegida>} />
      <Route path="/mensajes" element={<RutaProtegida titulo={titulos['/mensajes']}><MensajesPage /></RutaProtegida>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRouter
