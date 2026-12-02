export default function DriverSignupPanel() {
  return (
    <div className="flex h-full flex-col justify-between gap-8">
      <div className="space-y-3">
        <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase text-primary">
          ResQMeal Driver Network
        </span>

        <h2 className="text-2xl font-bold text-primary">
          Deliver surplus food, earn sustainably.
        </h2>

        <p className="max-w-sm text-sm text-muted">
          Join Cairo&apos;s dedicated quiet-logistics fleet rescuing fine
          gastronomy before closing hour.
        </p>
      </div>

      <div className="flex items-center justify-center">
        <div className="flex h-48 w-64 items-center justify-center rounded-2xl bg-white text-sm text-muted">
          Illustration
        </div>
      </div>

      <div className="rounded-xl bg-white p-4">
        <p className="text-xs font-semibold">Curated Fleet Standards</p>
        <p className="mt-1 text-xs text-muted">
          Your account is activated after admin approval. Our team verifies
          Egyptian National ID and licensing within 24 hours.
        </p>
      </div>
    </div>
  )
}