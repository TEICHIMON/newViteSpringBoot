import { Routes, Route } from 'react-router'
import Home from './pages/Home'

export default function App() {
  return (
    <div style={{
      fontFamily: 'sans-serif',
      maxWidth: 480,
      margin: '0 auto',
      padding: '1rem',
    }}>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </div>
  )
}
