import { useState } from 'react'
import TituloSeccion from './TituloSeccion'
import './Galeria.css'

const archivos = import.meta.glob('../assets/galeria/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
})
const fotos = Object.values(archivos)

function Galeria() {
  const [elegida, setElegida] = useState(null)

  return (
    <section id="galeria" className="galeria">
      <TituloSeccion titulo="Galería" />

      <div className="galeria-grilla">
        {fotos.map((foto, i) => (
          <button
            key={foto}
            type="button"
            className="galeria-item"
            onClick={() => setElegida(foto)}
          >
            <img src={foto} alt={`Trabajo ${i + 1} de Meliben Donitas`} loading="lazy" />
          </button>
        ))}
      </div>

      {elegida && (
        <div className="visor" onClick={() => setElegida(null)}>
          <img src={elegida} alt="Foto ampliada" />
          <button type="button" className="visor-cerrar" aria-label="Cerrar foto">
            ✕
          </button>
        </div>
      )}
    </section>
  )
}

export default Galeria