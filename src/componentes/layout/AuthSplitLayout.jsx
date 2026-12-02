export default function AuthSplitLayout({ form, panel, reverse = false }) {
  return (
    <div className="mx-auto grid min-h-[500px] max-w-6xl overflow-hidden rounded-2xl bg-white shadow-sm md:grid-cols-2">
      <div className={`p-10 ${reverse ? 'md:order-2' : ''}`}>{form}</div>
      <div className={`bg-mint p-10 ${reverse ? 'md:order-1' : ''}`}>{panel}</div>
    </div>
  )
}