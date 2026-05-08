import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FaqItem from '@/components/shared/FaqItem/FaqItem'

describe('FaqItem', () => {
  it('renders the question', () => {
    render(<FaqItem question="¿Atienden peluches?" answer="Sí." />)
    expect(screen.getByText('¿Atienden peluches?')).toBeInTheDocument()
  })

  it('answer is collapsed by default (aria-expanded false)', () => {
    render(<FaqItem question="¿Q?" answer="A." />)
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false')
  })

  it('clicking the button sets aria-expanded to true', async () => {
    const user = userEvent.setup()
    render(<FaqItem question="¿Q?" answer="A." />)
    await user.click(screen.getByRole('button'))
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true')
  })

  it('clicking open then closed resets aria-expanded to false', async () => {
    const user = userEvent.setup()
    render(<FaqItem question="¿Q?" answer="A." />)
    await user.click(screen.getByRole('button'))
    await user.click(screen.getByRole('button'))
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false')
  })

  it('answer container has aria-hidden true when closed', () => {
    render(<FaqItem question="¿Q?" answer="A." />)
    expect(screen.getByText('A.').closest('.faq-item__answer')).toHaveAttribute('aria-hidden', 'true')
  })

  it('answer container has aria-hidden false when open', async () => {
    const user = userEvent.setup()
    render(<FaqItem question="¿Q?" answer="A." />)
    await user.click(screen.getByRole('button'))
    expect(screen.getByText('A.').closest('.faq-item__answer')).toHaveAttribute('aria-hidden', 'false')
  })
})
