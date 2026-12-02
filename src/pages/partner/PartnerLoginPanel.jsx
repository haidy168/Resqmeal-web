export default function PartnerLoginPanel() {
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex justify-end">
        <span className="rounded-full bg-white px-3 py-1 text-xs text-muted">
          Verified Merchant Network
        </span>
      </div>

      <div className="flex flex-col items-center space-y-6 text-center">
        <div className="flex h-40 w-56 items-center justify-center rounded-2xl bg-white text-sm text-muted">
          Illustration
        </div>

        <h2 className="max-w-xs text-lg font-bold">
          Turn your daily surplus into revenue while reducing food waste
          across Cairo.
        </h2>
      </div>

      <div className="rounded-full bg-white px-6 py-3 text-center text-xs font-semibold">
        Over 450+ restaurants, bakeries &amp; hotels partnering with ResQMeal
      </div>
    </div>
  )
}