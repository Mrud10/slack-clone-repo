import { render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

describe('App', () => {
  beforeEach(() => {
    localStorage.clear()
    window.history.replaceState({}, '', '/')
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 200 }))
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('redirects unauthenticated users to the login page', async () => {
    render(<App />)

    expect(await screen.findByRole('heading', { name: 'Log in' })).toBeInTheDocument()
  })

  it('shows the home page for authenticated users', async () => {
    localStorage.setItem(
      'slack-clone.auth',
      JSON.stringify({
        token: 'fake-token',
        user: { userId: '1', email: 'alice@example.com', displayName: 'Alice' },
      }),
    )

    render(<App />)

    expect(await screen.findByText('Slack Clone')).toBeInTheDocument()
    expect(screen.getByText('Alice')).toBeInTheDocument()
  })
})
