import './TituloSeccion.css'

function TituloSeccion({ titulo }) {
    return (
        <div className="titulo-seccion">
            <h2>{titulo}</h2>
            <span>♥</span>
        </div>
    )
}

export default TituloSeccion