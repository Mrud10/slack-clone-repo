import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the sidebar navigation', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 200 }))

    render(<App />)

    expect(screen.getByText('Slack Clone')).toBeInTheDocument()
    expect(screen.getByText('Channels')).toBeInTheDocument()
    expect(screen.getByText('Direct Messages')).toBeInTheDocument()
    expect(await screen.findByText(/API status: online/)).toBeInTheDocument()
  })
})
