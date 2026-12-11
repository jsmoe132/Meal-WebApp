// The picture of the kitchen. Each placeholder box gets swapped for pixel art later.
function Fixture({ label, className = '' }) {
  return (
    <div
      className={`flex items-center justify-center rounded-lg border-2 border-dashed border-tan bg-beige text-xs uppercase tracking-wide opacity-80 ${className}`}
    >
      {label}
    </div>
  )
}

export default function KitchenScene({ isCooking = false }) {
  return (
    <div className="grid grid-cols-4 gap-3">
      <Fixture label="Window" className="col-span-2 h-20" />
      <Fixture label="Fridge" className="col-span-1 col-start-4 row-span-2" />
      <Fixture label="Sink" className="h-20" />
      <Fixture label={`Stove · pot (${isCooking ? 'cooking' : 'idle'})`} className="col-span-3 h-20" />
    </div>
  )
}
