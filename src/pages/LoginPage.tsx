import { useState } from 'react'
import type { FormEvent } from 'react'
import { authService } from '../services/auth.service'
import { useNavigate } from 'react-router-dom'

const LoginPage = () => {
  const [correo, setCorreo] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [cargando, setCargando] = useState(false)
  const navigate = useNavigate()

  const manejarEnvio = async (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    setError(null)
    setCargando(true)
    try {
      await authService.iniciarSesion(correo, contrasena)
      navigate('/dashboard')
    } catch (err) {
      setError('Correo o contraseña incorrectos')
    } finally {
      setCargando(false)
    }
  }

  return (
    <div className="pantalla-login">
      <div className="tarjeta-login">
        <h1>Tulipán</h1>
        <p>Ingresa para gestionar tu tienda</p>
        <form className="formulario" onSubmit={manejarEnvio}>
          <div className="campo">
            <label htmlFor="correo">Correo</label>
            <input
              id="correo"
              type="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
            />
          </div>
          <div className="campo">
            <label htmlFor="contrasena">Contraseña</label>
            <input
              id="contrasena"
              type="password"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              required
            />
          </div>
          {error && <p style={{ color: 'var(--color-peligro)', fontSize: '0.85rem' }}>{error}</p>}
          <button type="submit" className="boton boton-primario" disabled={cargando} style={{ width: '100%', justifyContent: 'center' }}>
            {cargando ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default LoginPage
