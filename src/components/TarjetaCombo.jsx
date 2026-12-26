import { linkWhatsApp } from '../data/contacto'

function TarjetaCombo({ combo }) {
  const mensaje = `¡Hola Meliben! Quiero consultar por el combo ${combo.nombre}`

  return (
    <article className="tarjeta">
      <img src={combo.foto} alt={`Combo ${combo.nombre}`} />

      <div className="tarjeta-info">
        <h3>{combo.nombre}</h3>
        <ul className="lista-combo">
          {combo.incluye.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <span className="precio">Consultar precio</span>
        <a
          className="boton"
          href={linkWhatsApp(mensaje)}
          target="_blank"
          rel="noreferrer"
        >
          Consultar combo
        </a>
      </div>
    </article>
  )
}

export default TarjetaCombo