import Image from 'next/image'
import Button from '@/components/shared/Button/Button'
import './ServiceCard.css'

export interface Service {
  title: string
  duration: string
  price: string
  description: string
  features?: string[]
  imageSrc?: string
  iconName?: string
}

export default function ServiceCard({
  title,
  duration,
  price,
  description,
  features,
  imageSrc,
  iconName,
}: Service) {
  return (
    <article className="service-card">
      <div className="service-card__image-area">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={title}
            fill
            className="service-card__image"
          />
        ) : (
          <span className="material-symbols-outlined service-card__icon">{iconName}</span>
        )}
      </div>
      <div className="service-card__body">
        <div className="service-card__header">
          <h3 className="service-card__title">{title}</h3>
          <span className="service-card__duration">{duration}</span>
        </div>
        <p className="service-card__description">{description}</p>
        {features && features.length > 0 && (
          <ul className="service-card__features">
            {features.map((f) => (
              <li key={f} className="service-card__feature">
                <span className="material-symbols-outlined service-card__check">check</span>
                {f}
              </li>
            ))}
          </ul>
        )}
        <div className="service-card__footer">
          <span className="service-card__price">{price}</span>
          <Button variant="primary" className="service-card__cta">Agendar</Button>
        </div>
      </div>
    </article>
  )
}
