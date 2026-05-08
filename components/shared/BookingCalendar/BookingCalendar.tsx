'use client'
import { useState } from 'react'
import './BookingCalendar.css'

const WEEK_DAYS = ['LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB', 'DOM']

export default function BookingCalendar() {
  const [selectedDay, setSelectedDay] = useState<number | null>(null)

  const today = new Date()
  const year = today.getFullYear()
  const month = today.getMonth()
  const currentDay = today.getDate()

  const firstDayOfWeek = new Date(year, month, 1).getDay()
  const offset = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const cells: (number | null)[] = [
    ...Array(offset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]

  function handleDayClick(day: number) {
    if (day < currentDay) return
    setSelectedDay(prev => (prev === day ? null : day))
  }

  return (
    <div className="booking-calendar">
      <div className="calendar__header">
        {WEEK_DAYS.map(d => (
          <div key={d} className="calendar__weekday">{d}</div>
        ))}
      </div>
      <div className="calendar__grid">
        {cells.map((day, i) =>
          day === null ? (
            <div key={`empty-${i}`} className="calendar__day calendar__day--empty" />
          ) : (
            <button
              key={day}
              className={[
                'calendar__day',
                'calendar__day--active',
                day < currentDay ? 'calendar__day--past' : '',
                day === selectedDay ? 'calendar__day--selected' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={() => handleDayClick(day)}
              disabled={day < currentDay}
              aria-label={String(day)}
              aria-pressed={day === selectedDay}
            >
              {day}
            </button>
          )
        )}
      </div>
      <button className="calendar__confirm">Confirmar Cita</button>
    </div>
  )
}
