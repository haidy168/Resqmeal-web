export default function TextField({ label, type = 'text', placeholder }) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold uppercase text-ink">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="h-12 w-full rounded-xl border border-divider bg-surface px-4 text-sm outline-none focus:border-primary"
      />
    </div>
  )
}