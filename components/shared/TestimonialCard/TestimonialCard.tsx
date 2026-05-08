import './TestimonialCard.css'

export interface Testimonial {
  quote: string
  author: string
  featured?: boolean
}

export default function TestimonialCard({ quote, author, featured }: Testimonial) {
  return (
    <blockquote className={`testimonial-card${featured ? ' testimonial-card--featured' : ''}`}>
      <span className="material-symbols-outlined testimonial-card__quote-icon">format_quote</span>
      <p className="testimonial-card__quote">{quote}</p>
      <footer className="testimonial-card__author">— {author}</footer>
    </blockquote>
  )
}
