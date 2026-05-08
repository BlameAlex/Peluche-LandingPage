import FaqItem from '@/components/shared/FaqItem/FaqItem'
import './FaqSection.css'

const FAQS = [
  {
    question: '¿Atienden peluches con trauma infantil?',
    answer: 'Sí, nuestro equipo de Luna Cotton está especializado en rehabilitación emocional mediante técnicas de reparación simbólica.',
  },
  {
    question: '¿Qué pasa si mi peluche perdió un ojo?',
    answer: 'Contamos con un inventario de ojos de cristal y plástico en distintos tamaños. El especialista evaluará el caso y reemplazará el ojo con el modelo más cercano al original.',
  },
  {
    question: '¿Trabajan con algodón original?',
    answer: 'Sí. Siempre intentamos utilizar el mismo tipo de relleno original. Para casos especiales, ofrecemos relleno orgánico hipoalergénico certificado.',
  },
  {
    question: '¿Aceptan urgencias después de ataques de perro?',
    answer: 'Aceptamos casos de emergencia con cita previa en el mismo día. Contáctanos por teléfono para priorizar tu caso.',
  },
]

export default function FaqSection() {
  return (
    <section className="faq" id="faq">
      <div className="faq__inner">
        <h2 className="faq__title">Consultas Frecuentes</h2>
        <div className="faq__list">
          {FAQS.map(({ question, answer }) => (
            <FaqItem key={question} question={question} answer={answer} />
          ))}
        </div>
      </div>
    </section>
  )
}
