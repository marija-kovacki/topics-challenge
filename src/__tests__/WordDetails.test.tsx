import { describe, it, expect, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import WordDetails from '../components/WordDetails'

describe('WordDetails', () => {
  const baseProps = {
    name: 'javascript',
    total: 123,
    onClose: vi.fn(),
  }

  it('renders heading, total and all sentiment values including zeros', () => {
    render(<WordDetails {...baseProps} sentiment={{ positive: 10, neutral: 0, negative: 5 }} />)

    const heading = screen.getByRole('heading', {
      name: /information on a topic: javascript/i,
      level: 2,
    })
    expect(heading).toBeInTheDocument()

    const dialog = screen.getByRole('dialog', {
      name: /information on a topic: javascript/i,
    })
    expect(dialog).toBeInTheDocument()

    expect(screen.getByText(/total mentions:/i)).toHaveTextContent('Total mentions: 123')

    const pos = screen.getByText(/positive:/i)
    const neu = screen.getByText(/neutral:/i)
    const neg = screen.getByText(/negative:/i)

    expect(pos).toHaveTextContent('Positive: 10')
    expect(neu).toHaveTextContent('Neutral: 0')
    expect(neg).toHaveTextContent('Negative: 5')
  })

  it('renders only provided sentiment keys and still shows zeros', () => {
    render(<WordDetails {...baseProps} sentiment={{ positive: 0, neutral: 2 }} />)

    expect(screen.getByText(/positive:/i)).toHaveTextContent('Positive: 0')
    expect(screen.getByText(/neutral:/i)).toHaveTextContent('Neutral: 2')
    expect(screen.queryByText(/negative:/i)).not.toBeInTheDocument()
  })

  it('invokes onClose when the close button is clicked', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(<WordDetails {...baseProps} sentiment={{ positive: 1 }} onClose={onClose} />)

    const closeButton = screen.getByRole('button', { name: /close/i })
    await user.click(closeButton)

    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('invokes onClose when clicking the dark overlay', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(<WordDetails {...baseProps} sentiment={{ positive: 1 }} onClose={onClose} />)

    const dialog = screen.getByRole('dialog', {
      name: /information on a topic:/i,
    })
    const overlay = dialog.previousSibling as HTMLElement
    expect(overlay).toBeTruthy()

    await user.click(overlay)
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('invokes onClose when pressing Escape key', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()

    render(
      <WordDetails
        name="javascript"
        total={123}
        sentiment={{ positive: 10, neutral: 5, negative: 1 }}
        onClose={onClose}
      />
    )

    await user.keyboard('{Escape}')
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('dialog has proper a11y attributes', () => {
    render(<WordDetails {...baseProps} sentiment={{ positive: 1, neutral: 0, negative: 0 }} />)

    const dialog = screen.getByRole('dialog', {
      name: /information on a topic: javascript/i,
    })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    const labelledById = dialog.getAttribute('aria-labelledby')
    expect(labelledById).toBeTruthy()

    const heading = within(dialog).getByRole('heading', {
      name: /information on a topic: javascript/i,
    })
    expect(heading.id).toBe(labelledById)
  })
})
