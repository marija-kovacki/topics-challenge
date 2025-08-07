import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import WordList from '../components/WordList'
import type { Word } from '../types'

function makeWord(overrides: Partial<Word> = {}): Word {
  return {
    id: '1',
    label: 'react',
    volume: 120,
    type: 'brand',
    sentiment: { positive: 10, neutral: 5, negative: 1 },
    sentimentScore: 65,
    burst: 1,
    ...overrides,
  }
}

describe('WordList', () => {
  it('renders a list of topics and each is focusable as a button-like element', () => {
    const words: Word[] = [
      makeWord({ id: '1', label: 'react' }),
      makeWord({
        id: '2',
        label: 'javascript',
        sentimentScore: 45,
        volume: 60,
      }),
      makeWord({
        id: '3',
        label: 'typescript',
        sentimentScore: 20,
        volume: 10,
      }),
    ]

    const onWordClick = vi.fn()
    render(<WordList words={words} onWordClick={onWordClick} />)

    expect(screen.getByRole('heading', { name: /topics/i })).toBeInTheDocument()

    words.forEach((w) => {
      const wordEl = screen.getByRole('button', {
        name: new RegExp(`show details for ${w.label}`, 'i'),
      })
      expect(wordEl).toBeInTheDocument()
      expect(screen.getByText(new RegExp(`^${w.label}$`, 'i'))).toBeVisible()
    })
  })

  it('invokes onWordClick when a word is clicked', async () => {
    const user = userEvent.setup()
    const words: Word[] = [makeWord({ id: '1', label: 'react' })]
    const onWordClick = vi.fn()

    render(<WordList words={words} onWordClick={onWordClick} />)

    const wordButton = screen.getByRole('button', {
      name: /show details for react/i,
    })

    await user.click(wordButton)
    expect(onWordClick).toHaveBeenCalledTimes(1)
    expect(onWordClick).toHaveBeenCalledWith(words[0])
  })

  it('invokes onWordClick when pressing Enter on a focused word', async () => {
    const words: Word[] = [makeWord({ id: '1', label: 'react' })]
    const onWordClick = vi.fn()

    render(<WordList words={words} onWordClick={onWordClick} />)

    const wordButton = screen.getByRole('button', {
      name: /show details for react/i,
    })

    wordButton.focus()
    expect(wordButton).toHaveFocus()

    wordButton.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    expect(onWordClick).toHaveBeenCalledTimes(1)
    expect(onWordClick).toHaveBeenCalledWith(words[0])
  })

  it('invokes onWordClick when pressing Space on a focused word', async () => {
    const words: Word[] = [makeWord({ id: '1', label: 'react' })]
    const onWordClick = vi.fn()

    render(<WordList words={words} onWordClick={onWordClick} />)

    const wordButton = screen.getByRole('button', {
      name: /show details for react/i,
    })

    wordButton.focus()
    expect(wordButton).toHaveFocus()

    wordButton.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }))
    expect(onWordClick).toHaveBeenCalledTimes(1)
    expect(onWordClick).toHaveBeenCalledWith(words[0])
  })

  it('applies color and font-size classes from helpers', () => {
    const words: Word[] = [makeWord({ id: '1', label: 'react', sentimentScore: 70, volume: 120 })]
    const onWordClick = vi.fn()
    render(<WordList words={words} onWordClick={onWordClick} />)

    const wordButton = screen.getByRole('button', {
      name: /show details for react/i,
    })

    const className = wordButton.getAttribute('class') ?? ''
    expect(className).toMatch(/\btext-green-600\b/)
    expect(className).toMatch(/\btext-3xl\b/)
  })
})
