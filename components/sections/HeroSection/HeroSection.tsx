import Image from 'next/image'
import Button from '@/components/shared/Button/Button'
import './HeroSection.css'

export default function HeroSection() {
  return (
    <header className="hero">
      <div className="hero__background">
        <Image
          src="/images/hero.png"
          alt="Oso de peluche en una barbería de lujo"
          fill
          className="hero__bg-image"
          priority
        />
        <div className="hero__overlay" />
      </div>
      <div className="hero__content">
        <div className="hero__text">
          <span className="hero__eyebrow">ARTESANÍA TEXTIL SUPERIOR</span>
          <h1 className="hero__heading">
            Tu peluche también merece verse impecable.
          </h1>
          <p className="hero__body">
            Cortes, restauración y bienestar textil para compañeros de vida. Tratamos a cada
            peluche con la dignidad y el cuidado que un miembro de la familia requiere.
          </p>
          <div className="hero__ctas">
            <a href="#booking">
              <Button variant="primary" className="hero__cta-primary">Reservar cita</Button>
            </a>
            <a href="#services">
              <Button variant="secondary" className="hero__cta-secondary">Ver tratamientos</Button>
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
