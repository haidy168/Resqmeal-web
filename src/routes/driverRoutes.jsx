import { Route } from 'react-router-dom'
import DriverLogin from '../pages/driver/DriverLogin'
import DriverSignup from '../pages/driver/DriverSignup'

export default function driverRoutes() {
  return (
    <>
      <Route path="/driver/login" element={<DriverLogin />} />
      <Route path="/driver/signup" element={<DriverSignup />} />
    </>
  )
}