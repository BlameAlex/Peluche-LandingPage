import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__grid">
        <div className="footer__brand">
          <div className="footer__logo">PELUCHE ATELIER</div>
          <p className="footer__tagline">
            "Porque los mejores amigos también necesitan cuidado profesional."
          </p>
          <div className="footer__socials">
            <span className="material-symbols-outlined footer__social-icon">share</span>
            <span className="material-symbols-outlined footer__social-icon">chat</span>
            <span className="material-symbols-outlined footer__social-icon">photo_camera</span>
          </div>
        </div>
        <div className="footer__col">
          <h4 className="footer__col-title">Servicios</h4>
          <ul className="footer__links">
            <li><a href="#services" className="footer__link">Limpieza</a></li>
            <li><a href="#services" className="footer__link">Sastrería</a></li>
            <li><a href="#services" className="footer__link">Estética</a></li>
          </ul>
        </div>
        <div className="footer__col">
          <h4 className="footer__col-title">Empresa</h4>
          <ul className="footer__links">
            <li><a href="#" className="footer__link">Newsletter</a></li>
            <li><a href="#" className="footer__link">Contáctanos</a></li>
            <li><a href="#" className="footer__link">Privacidad</a></li>
          </ul>
        </div>
        <div className="footer__col">
          <h4 className="footer__col-title">Suscríbete</h4>
          <p className="footer__newsletter-text">Recibe consejos de mantenimiento.</p>
          <form className="footer__newsletter-form" action="#">
            <input
              type="email"
              placeholder="Email"
              className="footer__newsletter-input"
              aria-label="Correo electrónico"
            />
            <button type="submit" className="footer__newsletter-btn" aria-label="Enviar">
              <span className="material-symbols-outlined">send</span>
            </button>
          </form>
        </div>
      </div>
      <div className="footer__bottom">
        <span className="footer__copyright">© 2024 Peluche Atelier Grooming. Todos los derechos reservados.</span>
      </div>
    </footer>
  )
}
