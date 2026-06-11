import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import * as authApi from '../api/auth'
import { AuthProvider } from '../auth/AuthContext'
import { SignupPage } from './SignupPage'

describe('SignupPage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('signs up with valid details', async () => {
    vi.spyOn(authApi, 'register').mockResolvedValue({
      token: 'fake-token',
      userId: '1',
      email: 'alice@example.com',
      displayName: 'Alice',
    })

    render(
      <MemoryRouter>
        <AuthProvider>
          <SignupPage />
        </AuthProvider>
      </MemoryRouter>,
    )

    await userEvent.type(screen.getByLabelText('Display name'), 'Alice')
    await userEvent.type(screen.getByLabelText('Email'), 'alice@example.com')
    await userEvent.type(screen.getByLabelText('Password'), 'password123')
    await userEvent.click(screen.getByRole('button', { name: 'Sign up' }))

    expect(authApi.register).toHaveBeenCalledWith('alice@example.com', 'password123', 'Alice')
    expect(JSON.parse(localStorage.getItem('slack-clone.auth')!).token).toBe('fake-token')
  })

  it('shows an error message when the email is already in use', async () => {
    vi.spyOn(authApi, 'register').mockRejectedValue(
      new authApi.ApiError('Email already in use: alice@example.com', 409),
    )

    render(
      <MemoryRouter>
        <AuthProvider>
          <SignupPage />
        </AuthProvider>
      </MemoryRouter>,
    )

    await userEvent.type(screen.getByLabelText('Display name'), 'Alice')
    await userEvent.type(screen.getByLabelText('Email'), 'alice@example.com')
    await userEvent.type(screen.getByLabelText('Password'), 'password123')
    await userEvent.click(screen.getByRole('button', { name: 'Sign up' }))

    expect(await screen.findByText(/Email already in use/)).toBeInTheDocument()
  })
})
