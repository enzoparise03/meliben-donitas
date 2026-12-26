import { bombones } from '../data/bombones'
import { linkWhatsApp } from '../data/contacto'
import './Productos.css'
import './Bombones.css'

function Bombones() {
  return (
    <section className="bombones">
      <img
        className="bombones-foto"
        src={bombones.foto}
        alt="Caja de bombones surtidos"
      />

      <div>
        <h2>Caja de bombones</h2>
        <p>{bombones.descripcion}</p>

        <h3>Sabores</h3>
        <ul className="sabores">
          {bombones.sabores.map((sabor) => (
            <li key={sabor}>{sabor}</li>
          ))}
        </ul>

        <span className="precio">Consultar precio</span>
        <a
          className="boton"
          href={linkWhatsApp('¡Hola Meliben! Quiero consultar por la caja de bombones')}
          target="_blank"
          rel="noreferrer"
        >
          Consultar
        </a>
      </div>
    </section>
  )
}

export default Bombones