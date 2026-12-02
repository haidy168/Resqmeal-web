import TextField from '../../componentes/ui/TextField'
import Button from '../../componentes/ui/Button'

export default function PartnerLoginForm() {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white">
          R
        </div>
        <span className="text-lg font-bold">ResQMeal</span>
        <span className="rounded-md bg-mint px-2 py-1 text-xs font-semibold text-primary">
          PARTNER PORTAL
        </span>
      </div>

      <h1 className="text-3xl font-bold">Partner Portal</h1>

      <p className="text-sm text-muted">
        Sign in to manage your surplus inventory, active orders, and store
        analytics.
      </p>

      <TextField label="Business Email" placeholder="e.g. manager@alprince.eg" />

      <TextField label="Password" type="password" placeholder="Enter password" />

      <div className="flex items-center justify-between text-xs">
        <label className="flex items-center gap-2 text-muted">
          <input type="checkbox" />
          Remember this device
        </label>
        <a href="#" className="font-semibold text-primary">
          Forgot password?
        </a>
      </div>

      <Button>Log in</Button>

      <p className="text-sm text-muted">
        New food provider or restaurant?{' '}
        <a href="#" className="font-semibold text-primary">
          Register your store as a partner
        </a>
      </p>

      <div className="flex items-center justify-between pt-5 text-xs text-muted">
        <span>Protected by enterprise grade encryption</span>
        <span>
          Need support? Call <b className="text-ink">19824</b>
        </span>
      </div>
    </div>
  )
}