// The "I'm done" button. Greyed out while the kitchen is empty.
export default function CookButton({ count, onCook }) {
  return (
    <button
      type="button"
      disabled={count === 0}
      onClick={onCook}
      className="self-center rounded-full bg-green px-8 py-3 font-semibold text-cream transition hover:bg-green-dark active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
    >
      Cook ({count})
    </button>
  )
}
