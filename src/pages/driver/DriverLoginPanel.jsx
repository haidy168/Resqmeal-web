export default function DriverLoginPanel() {
  return (
    <div className="flex flex-col items-center space-y-6 text-center">
      <div className="flex h-48 w-48 items-center justify-center rounded-full bg-white text-sm text-muted">
       
      </div>

      <h2 className="text-xl font-bold">Deliver Surplus. Prevent Food Waste.</h2>

      <p className="max-w-sm text-sm text-muted">
        Join hundreds of couriers across Nasr City, Maadi, New Cairo, and
        Zamalek collecting surplus artisan meals and connecting them with
        customers.
      </p>

      <div className="flex gap-4">
        <div className="rounded-xl bg-white px-6 py-3">
          <p className="font-bold text-primary">15–25 min</p>
          <p className="text-xs text-muted">Avg. Cairo Delivery</p>
        </div>
        <div className="rounded-xl bg-white px-6 py-3">
          <p className="font-bold text-primary">100% Tips</p>
          <p className="text-xs text-muted">Direct Courier Payout</p>
        </div>
      </div>

      <div className="rounded-xl bg-white p-4 text-start">
        <p className="text-xs font-semibold">
          Your account is activated after admin approval
        </p>
        <p className="mt-1 text-xs text-muted">
          New driver partner credentials undergo a rapid 24-hour verification
          by the Cairo dispatch office before order broadcasts are enabled.
        </p>
      </div>
    </div>
  )
}