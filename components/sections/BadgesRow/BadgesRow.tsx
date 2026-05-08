import './BadgesRow.css'

const BADGES = [
  { icon: 'inventory_2', label: '+12,000 peluches atendidos' },
  { icon: 'verified', label: 'Especialistas certificados' },
  { icon: 'eco', label: 'Relleno hipoalergénico premium' },
  { icon: 'favorite', label: 'Atención emocional incluida' },
]

export default function BadgesRow() {
  return (
    <section className="badges-row">
      <div className="badges-row__inner">
        {BADGES.map(({ icon, label }) => (
          <div key={label} className="badges-row__badge">
            <span className="material-symbols-outlined badges-row__icon">{icon}</span>
            <span className="badges-row__label">{label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
