import { linkWhatsApp } from '../data/contacto'
import './Portada.css'

function Portada() {
  return (
    <section className="portada">
      <div>
        <h1>Mini donitas y tortas personalizadas</h1>
        <p className="bajada">Pastelería artesanal con envíos en Gregorio de Laferrere, La Matanza.</p>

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
        <img src="/torta-personalizada.jpg" alt="Torta rosa decorada" />
        <span className="sello">♥ Hecho a mano</span>
      </div>
    </section>
  )
}

export default Portada
