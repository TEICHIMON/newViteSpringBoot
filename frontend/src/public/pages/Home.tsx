import { useEffect, useState } from 'react'
import axios from 'axios'

export default function Home() {
  const [apiMsg, setApiMsg] = useState<string>('')

  useEffect(() => {
    const token = localStorage.getItem('jwt_token')
    const headers = token ? { Authorization: `Bearer ${token}` } : {}
    axios.get('/api/hello', { headers })
      .then(res => setApiMsg(`${res.data.message} (user: ${res.data.user})`))
      .catch(() => setApiMsg('API call failed — not logged in or server down'))
  }, [])

  return (
    <div>
      <h1>Public Home</h1>
      <p>This is the public-facing module. Open to everyone.</p>
      <p><strong>API response:</strong> {apiMsg || 'loading...'}</p>
    </div>
  )
}
