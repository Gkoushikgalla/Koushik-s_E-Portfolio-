// This file is no longer used. The Landing page replaces Home.
// Kept as empty redirect.
import { Navigate } from 'react-router-dom'
export default function Home() {
  return <Navigate to="/" replace />
}
