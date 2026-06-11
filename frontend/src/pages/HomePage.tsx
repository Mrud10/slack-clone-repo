import { useEffect, useState } from 'react'
import { getApiHealth } from '../api/client'
import { useAuth } from '../auth/useAuth'

export function HomePage() {
  const { user, logout } = useAuth()
  const [apiOnline, setApiOnline] = useState<boolean | null>(null)

  useEffect(() => {
    getApiHealth().then(setApiOnline)
  }, [])

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <h1>Slack Clone</h1>
        <nav>
          <ul>
            <li>Channels</li>
            <li>Direct Messages</li>
          </ul>
        </nav>
        <div className="sidebar-footer">
          <span>{user?.displayName}</span>
          <button type="button" onClick={logout}>
            Log out
          </button>
        </div>
      </aside>
      <main className="main">
        <p>
          API status:{' '}
          {apiOnline === null ? 'checking…' : apiOnline ? 'online' : 'offline'}
        </p>
      </main>
    </div>
  )
}
