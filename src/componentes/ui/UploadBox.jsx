export default function UploadBox({ title, hint }) {
  return (
    <div className="flex h-32 cursor-pointer flex-col items-center justify-center rounded-xl bg-mint/60 px-4 text-center">
      <p className="text-sm font-semibold text-ink">{title}</p>
      <p className="mt-1 text-xs text-muted">{hint}</p>
    </div>
  )
}