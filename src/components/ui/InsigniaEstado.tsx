interface InsigniaEstadoProps {
  valor: string
  etiqueta: string
}

const InsigniaEstado = ({ valor, etiqueta }: InsigniaEstadoProps) => {
  return <span className={`insignia insignia-${valor}`}>{etiqueta}</span>
}

export default InsigniaEstado
