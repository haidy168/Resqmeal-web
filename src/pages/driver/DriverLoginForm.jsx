import TextField from '../../componentes/ui/TextField'
import Button from '../../componentes/ui/Button'

export default function DriverLoginForm() {
  return (
    <div className="space-y-5">
      <span className="inline-block rounded-md bg-mint px-3 py-1 text-xs font-semibold text-primary">
        Fast Handoff & Rescue Logistics
      </span>

      <h1 className="text-3xl font-bold">Driver App</h1>

      <p className="text-sm text-muted">
        Sign in to access real-time meal pickup batches, live dispatch
        navigation, and route earnings in Greater Cairo.
      </p>

      <TextField label="Phone number or email" placeholder="+20 102 984 1120" />

      <TextField label="Password" type="password" placeholder="Enter password" />

      <label className="flex items-center gap-2 text-xs text-muted">
        <input type="checkbox" defaultChecked />
        Keep me signed in on this dispatch terminal
      </label>

      <Button>Log in</Button>

      <p className="border-t border-divider pt-5 text-center text-sm text-muted">
        New courier to our rescue fleet?{' '}
        <a href="#" className="font-semibold text-ink">
          Sign up as a driver
        </a>
      </p>
    </div>
  )
}