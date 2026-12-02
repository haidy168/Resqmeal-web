import { Routes, Route, Navigate } from 'react-router-dom'
import driverRoutes from './routes/driverRoutes'
import partnerRoutes from './routes/partnerRoutes'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/partner/login" replace />} />
      {driverRoutes()}
      {partnerRoutes()}
    </Routes>
  )
}