import BookingCalendar from '@/components/shared/BookingCalendar/BookingCalendar'
import './BookingSection.css'

const SPECIALISTS = [
  { name: 'Dra. Emilia Softpaw', role: 'Experta en Restauración' },
  { name: 'Marco Fluff', role: 'Estilista Senior' },
  { name: 'Luna Cotton', role: 'Terapia Emocional' },
]

export default function BookingSection() {
  return (
    <section className="booking" id="booking">
      <div className="booking__inner">
        <div className="booking__card">
          <div className="booking__info">
            <h2 className="booking__title">Reserva Tu Consulta</h2>
            <p className="booking__subtitle">
              Selecciona el especialista que mejor se adapte a las necesidades de tu acompañante.
            </p>
            <ul className="booking__specialists">
              {SPECIALISTS.map(({ name, role }) => (
                <li key={name} className="booking__specialist">
                  <div className="booking__avatar">
                    <span className="material-symbols-outlined">person</span>
                  </div>
                  <div>
                    <p className="booking__specialist-name">{name}</p>
                    <p className="booking__specialist-role">{role}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="booking__calendar-wrap">
            <BookingCalendar />
          </div>
        </div>
      </div>
    </section>
  )
}
