import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import axios from 'axios'

export default function Dashboard() {
  const navigate = useNavigate()
  const [apiData, setApiData] = useState<{ message: string; user: string } | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const token = localStorage.getItem('jwt_token')
    axios.get('/api/hello', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => setApiData(res.data))
      .catch(() => setError('Failed to fetch API — token may be expired'))
  }, [])

  function logout() {
    localStorage.removeItem('jwt_token')
    navigate('/login')
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Admin Dashboard</h1>
        <button onClick={logout}>Logout</button>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#f5f5f5', borderRadius: '8px' }}>
        <h2>API Response</h2>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {apiData ? (
          <dl>
            <dt><strong>Message</strong></dt>
            <dd>{apiData.message}</dd>
            <dt><strong>Authenticated user</strong></dt>
            <dd>{apiData.user}</dd>
          </dl>
        ) : (
          !error && <p>Loading...</p>
        )}
      </div>

      <p style={{ marginTop: '1rem' }}>
        <a href="/public/">Back to Public site</a>
      </p>
    </div>
  )
}
