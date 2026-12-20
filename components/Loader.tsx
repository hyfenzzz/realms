export default function Loader({
  label = 'Opening the pages…',
  fullScreen = false,
}: {
  label?: string
  fullScreen?: boolean
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{ animationDelay: '200ms' }}
      className={`relative flex animate-fade-in flex-col items-center justify-center gap-6 overflow-hidden px-6 text-center ${
        fullScreen ? 'min-h-dvh bg-deep text-white' : 'min-h-[50vh] text-parchment'
      }`}
    >
      {/* Glow */}
      <div aria-hidden className="absolute h-48 w-48 animate-float rounded-full bg-violet/40 blur-3xl" />

      {/* Quill */}
      <span className="relative animate-pulse rounded-full border-2 border-violet/60 bg-white/10 p-5 text-violet [&_svg]:h-10 [&_svg]:w-10">
      </span>

      {/* Label and ink line */}
      <div className="relative">
        <p className="font-serif text-xl">{label}</p>
        <span aria-hidden className="mx-auto mt-3 block h-0.5 w-32 animate-ink rounded bg-violet" />
      </div>
    </div>
  )
}