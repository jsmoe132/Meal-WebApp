// Friendly message for loading, empty and error states, so no screen is ever blank.
export default function StatusMessage({ emoji, children }) {
  return (
    <div className="flex flex-col items-center gap-2 py-12 text-center">
      {emoji && <span className="text-4xl">{emoji}</span>}
      <p>{children}</p>
    </div>
  )
}
