export default function Button({ children }) {
  return (
    <button className="h-12 w-full rounded-xl bg-primary font-semibold text-white">
      {children}
    </button>
  )
}