interface EstadoVacioProps {
  mensaje: string
}

const EstadoVacio = ({ mensaje }: EstadoVacioProps) => {
  return <p className="estado-vacio">{mensaje}</p>
}

export default EstadoVacio
