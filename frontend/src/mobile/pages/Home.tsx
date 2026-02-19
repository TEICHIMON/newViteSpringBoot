import { useEffect, useState } from 'react'
import axios from 'axios'

export default function Home() {
  const [apiMsg, setApiMsg] = useState<string>('')

  useEffect(() => {
    axios.get('/api/hello')
      .then(res => setApiMsg(`${res.data.message} (user: ${res.data.user})`))
      .catch(() => setApiMsg('API call failed'))
  }, [])

  return (
    <div>
      <h1 style={{ fontSize: '1.5rem' }}>Mobile Home</h1>
      <p>Mobile-optimised view. Open to everyone.</p>
      <div style={{
        marginTop: '1rem',
        padding: '1rem',
        background: '#f0f0f0',
        borderRadius: '8px',
        fontSize: '0.9rem',
      }}>
        <strong>API:</strong> {apiMsg || 'loading...'}
      </div>
      <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <a href="/public/" style={{ color: 'blue' }}>Public site</a>
        <a href="/admin/" style={{ color: 'blue' }}>Admin site</a>
      </div>
    </div>
  )
}
