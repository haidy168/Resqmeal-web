import AuthSplitLayout from '../../componentes/layout/AuthSplitLayout'
import DriverSignupForm from './DriverSignupForm'
import DriverSignupPanel from './DriverSignupPanel'

export default function DriverSignup() {
  return (
    <div className="min-h-screen bg-surface p-10">
      <AuthSplitLayout
        reverse
        form={<DriverSignupForm />}
        panel={<DriverSignupPanel />}
      />
    </div>
  )
}