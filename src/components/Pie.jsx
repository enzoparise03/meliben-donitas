import logo from '../assets/logo.jpg'
import { linkWhatsApp } from '../data/contacto'
import './Pie.css'

function Pie() {
  const anio = new Date().getFullYear()

  return (
    <footer className="pie">
      <div className="pie-marca">
        <img src={logo} alt="Logo de Meliben Donitas" />
        <p>Meliben Donitas</p>
      </div>

      <ul className="pie-contacto">
        <li>
          WhatsApp:{' '}
          <a
            href={linkWhatsApp('¡Hola Meliben! Tengo una consulta')}
            target="_blank"
            rel="noreferrer"
          >
            +54 9 11 3824-1871
          </a>
        </li>
        <li>
          Instagram:{' '}
          <a
            href="https://www.instagram.com/meliben.donitas"
            target="_blank"
            rel="noreferrer"
          >
            @meliben.donitas
          </a>
        </li>
        <li>Envíos en Gregorio de Laferrere, La Matanza, Buenos Aires</li>
      </ul>

      <p className="pie-copy">© {anio} Meliben Donitas</p>
    </footer>
  )
}

export default Pie
