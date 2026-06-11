export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080'
export const WS_URL = import.meta.env.VITE_WS_URL ?? 'ws://localhost:8081'

export async function getApiHealth(): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}/api/health`)
    return res.ok
  } catch {
    return false
  }
}
