export type SortMode = 'all' | 'recent' | 'trending'

export default function Sidebar({
  sort,
  onSort,
}: {
  sort: SortMode
  onSort: (s: SortMode) => void
}) {
  const item = (mode: SortMode, label: string) => (
    <button
      onClick={() => onSort(mode)}
      className={`block w-full rounded px-3 py-2 text-left ${
        sort === mode ? 'bg-gray-200 font-semibold' : 'hover:bg-gray-100'
      }`}
    >
      {label}
    </button>
  )

  return (
    <aside className="w-56 shrink-0 border-r border-black bg-white p-4 pt-20 text-black">
      {item('all', 'All')}
      {item('recent', 'Recent')}
      {item('trending', 'Trending')}
    </aside>
  )
}