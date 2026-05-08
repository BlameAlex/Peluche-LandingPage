import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Button from '@/components/shared/Button/Button'

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Reservar</Button>)
    expect(screen.getByRole('button', { name: 'Reservar' })).toBeInTheDocument()
  })

  it('applies primary class by default', () => {
    render(<Button>OK</Button>)
    expect(screen.getByRole('button')).toHaveClass('btn--primary')
  })

  it('applies secondary class when variant is secondary', () => {
    render(<Button variant="secondary">OK</Button>)
    expect(screen.getByRole('button')).toHaveClass('btn--secondary')
  })

  it('applies ghost class when variant is ghost', () => {
    render(<Button variant="ghost">OK</Button>)
    expect(screen.getByRole('button')).toHaveClass('btn--ghost')
  })

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup()
    const onClick = jest.fn()
    render(<Button onClick={onClick}>Click</Button>)
    await user.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('forwards className prop', () => {
    render(<Button className="custom">X</Button>)
    expect(screen.getByRole('button')).toHaveClass('custom')
  })
})
