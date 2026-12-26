import { useState } from 'react'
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
    const [abierto, setAbierto] = useState(false)
    return (
        <header className="header">
            <a href="#inicio" className="marca">
                <img src={logo} alt="Logo de Meliben Donitas" />
                <span>Meliben Donitas</span>
            </a>

            <nav className={abierto ? 'menu abierto' : 'menu'}>
                {enlaces.map((enlace) => (
                    <a
                        key={enlace.destino}
                        href={enlace.destino}
                        onClick={() => setAbierto(false)}
                    >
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
                Pedir <span className="texto-largo">por WhatsApp</span>
            </a>

            <button
                type="button"
                className="hamburguesa"
                onClick={() => setAbierto(!abierto)}
                aria-label="Abrir o cerrar el menú"
                aria-expanded={abierto}
            >
                {abierto ? '✕' : '☰'}
            </button>
        </header>
    )
}

export default Header