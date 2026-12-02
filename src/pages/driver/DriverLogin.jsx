import AuthShell from '../../componentes/layout/AuthShell'
import AuthSplitLayout from '../../componentes/layout/AuthSplitLayout'
import DriverLoginForm from './DriverLoginForm'
import DriverLoginPanel from './DriverLoginPanel'

export default function DriverLogin() {
  return (
    <AuthShell>
      <AuthSplitLayout
        form={<DriverLoginForm />}
        panel={<DriverLoginPanel />}
      />
    </AuthShell>
  )
}