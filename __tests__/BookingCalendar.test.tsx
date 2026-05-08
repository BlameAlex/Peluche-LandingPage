import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BookingCalendar from '@/components/shared/BookingCalendar/BookingCalendar'

describe('BookingCalendar', () => {
  it('renders day-of-week headers', () => {
    render(<BookingCalendar />)
    expect(screen.getByText('LUN')).toBeInTheDocument()
    expect(screen.getByText('DOM')).toBeInTheDocument()
  })

  it('renders the confirm button', () => {
    render(<BookingCalendar />)
    expect(screen.getByRole('button', { name: 'Confirmar Cita' })).toBeInTheDocument()
  })

  it('no day is selected by default', () => {
    render(<BookingCalendar />)
    const selected = document.querySelector('.calendar__day--selected')
    expect(selected).toBeNull()
  })

  it('clicking an active day selects it', async () => {
    const user = userEvent.setup()
    render(<BookingCalendar />)
    const activeDays = document.querySelectorAll('.calendar__day--active:not(:disabled)')
    if (activeDays.length > 0) {
      await user.click(activeDays[0] as HTMLElement)
      expect(activeDays[0]).toHaveClass('calendar__day--selected')
    }
  })

  it('clicking a selected day deselects it', async () => {
    const user = userEvent.setup()
    render(<BookingCalendar />)
    const activeDays = document.querySelectorAll('.calendar__day--active:not(:disabled)')
    if (activeDays.length > 0) {
      const day = activeDays[0] as HTMLElement
      await user.click(day)
      await user.click(day)
      expect(day).not.toHaveClass('calendar__day--selected')
    }
  })
})
