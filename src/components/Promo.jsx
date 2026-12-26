import { promo } from "../data/promo";
import { linkWhatsApp } from "../data/contacto";
import './Promo.css'

function Promo() {
    if (!promo.activa){
        return null;
    }

    return (
        <section if="promos" className="promo">
        <div>
            <p className="promo-etiqueta">{promo.etiqueta}</p>
            <h2>{promo.titulo}</h2>
            <p>{promo.texto}</p>
        </div>

        <a
        className="boton"
        href={linkWhatsApp(promo.mensaje)}
        target="_blank"
        rel="noreferrer"
      >
        {promo.boton}
      </a>
        </section>
    ) 
}

export default Promo