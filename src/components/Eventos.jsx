import TituloSeccion from './TituloSeccion'
import TarjetaCombo from './TarjetaCombo'
import { combos } from '../data/combos'
import './Productos.css'
import './Eventos.css'

function Eventos() {
  return (
    <section id="eventos" className="eventos">
      <TituloSeccion titulo="Combos para eventos" />

      <div className="grilla">
        {combos.map((combo) => (
          <TarjetaCombo key={combo.nombre} combo={combo} />
        ))}
      </div>
    </section>
  )
}

export default Eventos