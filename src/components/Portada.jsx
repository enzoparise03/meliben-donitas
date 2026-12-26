import foto from '../assets/portada.jpg'
import { linkWhatsApp } from '../data/contacto'
import './Portada.css'

function Portada() {
  return (
    <section className="portada">
      <div>
        <h1>Todo lo dulce que te encanta</h1>
        <p className="bajada">Donitas, tortas y tartas para todo evento</p>

        <div className="portada-botones">
          <a
            className="boton"
            href={linkWhatsApp('¡Hola Meliben! Quiero hacer un pedido')}
            target="_blank"
            rel="noreferrer"
          >
            Hacer mi pedido
          </a>
          <a className="boton boton-borde" href="#productos">
            Ver productos
          </a>
        </div>
      </div>

      <div className="portada-foto">
        <img src={foto} alt="Torta rosa decorada con mariposas doradas" />
        <span className="sello">♥ Hecho a mano</span>
      </div>
    </section>
  )
}

export default Portada