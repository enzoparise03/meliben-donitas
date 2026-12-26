import TituloSeccion from './TituloSeccion'
import TarjetaProducto from './TarjetaProducto'
import { productos } from '../data/productos'
import './Productos.css'

function Productos() {
  return (
    <section id="productos" className="productos">
      <TituloSeccion titulo="Productos" />

      <div className="grilla">
        {productos.map((producto) => (
          <TarjetaProducto key={producto.nombre} producto={producto} />
        ))}
      </div>
    </section>
  )
}

export default Productos