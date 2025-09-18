import { Link } from 'react-router-dom'
import '../styles/inicio.css'
import imgBanner from '../Assets/imagenBaner.jpg'
import creditCard from '../Assets/creditCard.svg'
import shipping from '../Assets/shipping.svg'
import check from '../Assets/check.svg'

const Inicio = () => {

  return (
    <>
      <section className='inicio'>
        <h1>Encontra los mejores stickers</h1>
        <article className="banner-horizontal">
          <div className="banner-image">
            <img src={imgBanner} alt="Banner de stickers" />
          </div>
          <div className="banner-content">
            <h2>Descubrí nuestra nueva colección de stickers</h2>
            <p>Stickers originales para decorar tus cosas favoritas. ¡No te los pierdas!</p>
            <Link to='/catalogo'>Ver colección</Link>
          </div>
        </article>
        <article className="benefits">
          <div className="benefit-card">
            <img src={creditCard} alt="Pago con tarjeta" />
            <h3>Pago con tarjeta</h3>
            <p>Podés pagar de forma segura con tarjeta de crédito o débito.</p>
          </div>
          <div className="benefit-card">
            <img src={shipping} alt="Envío gratis" />
            <h3>Envío gratis</h3>
            <p>Recibí tus stickers en cualquier punto del país sin costo extra.</p>
          </div>
          <div className="benefit-card">
            <img src={check} alt="Garantía" />
            <h3>Garantía de satisfacción</h3>
            <p>Si no te gustan tus stickers, te devolvemos el dinero.</p>
          </div>
        </article>
      </section>

    </>
  )
}

export default Inicio
