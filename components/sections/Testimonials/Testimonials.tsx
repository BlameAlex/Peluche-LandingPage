import TestimonialCard, { Testimonial } from '@/components/shared/TestimonialCard/TestimonialCard'
import './Testimonials.css'

const TESTIMONIALS: Testimonial[] = [
  {
    quote: '"Mi oso recuperó la confianza y su suavidad característica después de años de olvido en el ático."',
    author: 'Familia Martínez',
  },
  {
    quote: '"Pensé que ya no tenía salvación después de la mudanza, pero la Dra. Softpaw hizo un milagro."',
    author: 'Elena R.',
    featured: true,
  },
  {
    quote: '"El relleno premium cambió nuestra relación; ahora es tan firme y abrazable como el primer día."',
    author: 'Jorge L.',
  },
]

export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="testimonials__inner">
        {TESTIMONIALS.map((t) => (
          <TestimonialCard key={t.author} {...t} />
        ))}
      </div>
    </section>
  )
}
