import AuthSplitLayout from '../../componentes/layout/AuthSplitLayout'
import PartnerLoginForm from './PartnerLoginForm'
import PartnerLoginPanel from './PartnerLoginPanel'

export default function PartnerLogin() {
  return (
    <div className="min-h-screen bg-surface p-10">
      <AuthSplitLayout
        form={<PartnerLoginForm />}
        panel={<PartnerLoginPanel />}
      />
    </div>
  )
}