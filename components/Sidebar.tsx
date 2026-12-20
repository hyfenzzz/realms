export type SortMode = 'all' | 'recent' | 'trending'

export default function Sidebar({
  open,
  sort,
  onSort,
}: {
  open: boolean
  sort: SortMode
  onSort: (s: SortMode) => void
}) {
  const item = (mode: SortMode, label: string) => (
    <button
      onClick={() => onSort(mode)}
      className={`block w-full rounded-lg px-3 py-2 text-left transition ${
        sort === mode
          ? 'bg-dusk text-ember'
          : 'text-mist hover:bg-dusk/60 hover:text-parchment'
      }`}
    >
      {label}
    </button>
  )

  return (
    <aside
      inert={!open}
      className={`fixed left-0 top-0 z-20 h-full w-60 border-r border-line bg-night p-4 pt-20 transition-transform duration-300 ease-out ${
        open ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <p className="mb-2 px-3 text-xs uppercase tracking-widest text-mist">Browse</p>
      {item('all', 'All')}
      {item('recent', 'Recent')}
      {item('trending', 'Trending')}
    </aside>
  )
}