import ServiceCard, { Service } from '@/components/shared/ServiceCard/ServiceCard'
import './ServicesGrid.css'

const SERVICES: Service[] = [
  {
    title: 'Corte & Peinado',
    duration: '45 MIN',
    price: '$45',
    description: 'Estética profesional para recuperar la silueta y suavidad original.',
    features: ['Lavado en seco', 'Peinado manual'],
    imageSrc: '/images/fur-trimming.png',
  },
  {
    title: 'Lavado Terapéutico',
    duration: '60 MIN',
    price: '$60',
    description: 'Eliminación profunda de impurezas con agentes neutros y ozono.',
    features: ['Inmersión orgánica', 'Secado lento'],
    imageSrc: '/images/marble-bath.png',
  },
  {
    title: 'Cirugía de Costuras',
    duration: '90 MIN',
    price: '$85',
    description: 'Reparación invisible de desgarros y refuerzo estructural.',
    features: ['Hilo de alta resistencia', 'Técnica quirúrgica'],
    imageSrc: '/images/needle-thread.png',
  },
  {
    title: 'Relleno Premium',
    duration: '30 MIN',
    price: '$30',
    description: 'Micro-perlas de algodón orgánico para recuperar el volumen.',
    iconName: 'cloud_download',
  },
  {
    title: 'Rehabilitación Emocional',
    duration: 'VARIABLE',
    price: '$50',
    description: 'Especialistas en peluches que han sufrido pérdidas o traumas.',
    iconName: 'psychology',
  },
  {
    title: 'Cambio de Imagen',
    duration: '120 MIN',
    price: '$120',
    description: 'Rediseño completo incluyendo accesorios y bordados.',
    iconName: 'auto_fix_high',
  },
]

export default function ServicesGrid() {
  return (
    <section className="services-grid" id="services">
      <div className="services-grid__inner">
        <div className="services-grid__heading">
          <h2 className="services-grid__title">Nuestros Servicios</h2>
          <div className="services-grid__divider" />
        </div>
        <div className="services-grid__cards">
          {SERVICES.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  )
}
