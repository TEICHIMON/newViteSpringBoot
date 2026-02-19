import { Navigate } from 'react-router'
import type { ReactNode } from 'react'

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const token = localStorage.getItem('jwt_token')
  if (!token) {
    return <Navigate to="/login" replace />
  }
  return <>{children}</>
}
