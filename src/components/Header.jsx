import logo from '../assets/logo.jpg'
import { linkWhatsApp } from '../data/contacto'
import './Header.css'

const enlaces = [
  { texto: 'Productos', destino: '#productos' },
  { texto: 'Promos', destino: '#promos' },
  { texto: 'Eventos', destino: '#eventos' },
  { texto: 'Galería', destino: '#galeria' },
  { texto: 'Cómo pedir', destino: '#como-pedir' },
]

function Header() {
  return (
    <header className="header">
      <a href="#inicio" className="marca">
        <img src={logo} alt="Logo de Meliben Donitas" />
        <span>Meliben Donitas</span>
      </a>

      <nav className="menu">
        {enlaces.map((enlace) => (
          <a key={enlace.destino} href={enlace.destino}>
            {enlace.texto}
          </a>
        ))}
      </nav>

      <a
        className="boton"
        href={linkWhatsApp('¡Hola Meliben! Quiero hacer un pedido')}
        target="_blank"
        rel="noreferrer"
      >
        Pedir por WhatsApp
      </a>
    </header>
  )
}

export default Header