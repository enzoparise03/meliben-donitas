import Header from './components/Header'
import Portada from './components/Portada'
import Promo from './components/Promo'
import Productos from './components/Productos'
import Eventos from './components/Eventos'
import Bombones from './components/Bombones'
import Galeria from './components/Galeria'
import ComoPedir from './components/ComoPedir'
import Pie from './components/Pie'

function App() {
  return (
    <>
      <Header />
      <main id="inicio">
        <Portada />
        <Promo />
        <Productos />
        <Eventos />
        <Bombones />
        <Galeria />
        <ComoPedir />
      </main>
      <Pie />
    </>
  )
}

export default App