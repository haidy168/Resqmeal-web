import { Route } from 'react-router-dom'
import PartnerLogin from '../pages/partner/PartnerLogin'

export default function partnerRoutes() {
  return (
    <>
      <Route path="/partner/login" element={<PartnerLogin />} />
    </>
  )
}