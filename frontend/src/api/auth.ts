import { API_URL } from './client'

export interface AuthResponse {
  token: string
  userId: string
  email: string
  displayName: string
}

export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

async function postAuth(path: string, body: unknown): Promise<AuthResponse> {
  const res = await fetch(`${API_URL}/api/auth/${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const data = await res.json().catch(() => null)
    throw new ApiError(data?.message ?? 'Request failed', res.status)
  }

  return res.json()
}

export function register(email: string, password: string, displayName: string) {
  return postAuth('register', { email, password, displayName })
}

export function login(email: string, password: string) {
  return postAuth('login', { email, password })
}
