'use client'
import { useState } from 'react'
import './FaqItem.css'

interface FaqItemProps {
  question: string
  answer: string
}

export default function FaqItem({ question, answer }: FaqItemProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="faq-item">
      <button
        className="faq-item__trigger"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span className="faq-item__question">{question}</span>
        <span className={`material-symbols-outlined faq-item__chevron${isOpen ? ' faq-item__chevron--open' : ''}`}>
          expand_more
        </span>
      </button>
      <div
        className={`faq-item__answer${isOpen ? ' faq-item__answer--open' : ''}`}
        aria-hidden={!isOpen}
      >
        <p className="faq-item__answer-text">{answer}</p>
      </div>
    </div>
  )
}
