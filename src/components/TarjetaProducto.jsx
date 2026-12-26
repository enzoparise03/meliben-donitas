import { linkWhatsApp } from '../data/contacto'

function TarjetaProducto({ producto }) {
  const mensaje = `¡Hola Meliben! Quiero consultar por ${producto.nombre}`

  return (
    <article className="tarjeta">
      <img src={producto.foto} alt={producto.nombre} />

      <div className="tarjeta-info">
        <h3>{producto.nombre}</h3>
        <p>{producto.descripcion}</p>
        <span className="precio">Consultar precio</span>
        <a
          className="boton"
          href={linkWhatsApp(mensaje)}
          target="_blank"
          rel="noreferrer"
        >
          Consultar
        </a>
      </div>
    </article>
  )
}

export default TarjetaProducto