import Button from '@/components/shared/Button/Button'
import './NavBar.css'

export default function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <div className="navbar__logo">PELUCHE ATELIER</div>
        <div className="navbar__links">
          <a href="#services" className="navbar__link navbar__link--active">Servicios</a>
          <a href="#before-after" className="navbar__link">Antes y Después</a>
          <a href="#booking" className="navbar__link">Reservas</a>
          <a href="#faq" className="navbar__link">FAQ</a>
        </div>
        <a href="#booking" className="navbar__cta-wrap">
          <Button variant="primary" className="navbar__cta">Reservar Cita</Button>
        </a>
      </div>
    </nav>
  )
}
