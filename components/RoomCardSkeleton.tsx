export default function RoomCardSkeleton() {
  return (
    <div
      aria-hidden
      className="mb-6 break-inside-avoid overflow-hidden rounded-3xl border-4 border-deep bg-night"
    >
      {/* Dark top section */}
      <div className="animate-pulse bg-deep p-6">
        <div className="h-6 w-2/3 rounded bg-white/25" />
        <div className="mt-4 h-3 w-full rounded bg-white/15" />
        <div className="mt-2 h-3 w-5/6 rounded bg-white/15" />
        <div className="mt-5 flex gap-2">
          <div className="h-5 w-16 rounded-full bg-white/15" />
          <div className="h-5 w-20 rounded-full bg-white/15" />
        </div>
      </div>

      {/* Lighter bottom section (the first-post preview) */}
      <div className="animate-pulse p-6">
        <div className="h-3 w-20 rounded bg-dusk" />
        <div className="mt-3 h-3 w-full rounded bg-dusk" />
        <div className="mt-2 h-3 w-full rounded bg-dusk" />
        <div className="mt-2 h-3 w-3/4 rounded bg-dusk" />
      </div>
    </div>
  )
}