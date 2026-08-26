interface TarjetaMetricaProps {
  etiqueta: string
  valor: string
}

const TarjetaMetrica = ({ etiqueta, valor }: TarjetaMetricaProps) => {
  return (
    <div className="tarjeta-metrica">
      <p className="tarjeta-metrica-etiqueta">{etiqueta}</p>
      <p className="tarjeta-metrica-valor">{valor}</p>
    </div>
  )
}

export default TarjetaMetrica
