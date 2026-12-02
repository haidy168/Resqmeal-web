export default function AuthShell({ children }) {
  return (
    <div className="min-h-screen bg-surface">
      <header className="flex items-center justify-between border-b border-divider bg-white px-8 py-4">
        <div className="flex items-center gap-3">
          <span className="text-lg font-bold">ResQMeal</span>
          <span className="rounded-md bg-mint px-2 py-1 text-xs font-semibold text-primary">
            DRIVER PARTNER
          </span>
        </div>

        <div className="flex items-center gap-6 text-sm text-muted">
          <span>Driver Support</span>
          <span>Courier Network: Greater Cairo</span>
          <span>العربية</span>
        </div>
      </header>

      <main className="p-10">{children}</main>

      <footer className="flex items-center justify-between border-t border-divider bg-white px-8 py-4 text-sm text-muted">
        <div className="flex gap-4">
          <span className="font-semibold text-ink">ResQMeal Driver Network</span>
          <span>Mindful Food Rescue Logistics</span>
          <span>Greater Cairo Hub</span>
        </div>

        <div className="flex gap-4">
          <span>Driver Terms</span>
          <span>Safety Guidelines</span>
          <span className="font-semibold text-ink">Dispatch Hotline: 19824</span>
        </div>
      </footer>
    </div>
  )
}