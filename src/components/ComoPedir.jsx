import TituloSeccion from './TituloSeccion'
import { pasos } from '../data/pasos'
import { linkWhatsApp } from '../data/contacto'
import './ComoPedir.css'

function ComoPedir() {
  return (
    <section id="como-pedir" className="como-pedir">
      <TituloSeccion titulo="Cómo pedir" />

      <ol className="pasos">
        {pasos.map((paso, i) => (
          <li key={paso.titulo} className="paso">
            <span className="paso-numero">{i + 1}</span>
            <h3>{paso.titulo}</h3>
            <p>{paso.texto}</p>
          </li>
        ))}
      </ol>

      <a
        className="boton"
        href={linkWhatsApp('¡Hola Meliben! Quiero hacer un pedido')}
        target="_blank"
        rel="noreferrer"
      >
        Hacer mi pedido
      </a>
    </section>
  )
}

export default ComoPedir