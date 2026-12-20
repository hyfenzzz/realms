'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { fetchRooms } from '@/lib/fetchRooms'
import type { Room } from '@/lib/types'
import RoomCard from '@/components/RoomCard'
import Sidebar, { type SortMode } from '@/components/Sidebar'
import RoomCardSkeleton from '@/components/RoomCardSkeleton'

export default function BrowseRooms() {
  const [allRooms, setAllRooms] = useState<Room[]>([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const [sort, setSort] = useState<SortMode>('all')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    fetchRooms().then((r) => {
      setAllRooms(r)
      setLoading(false)
    })
  }, [])

  const allTags = Array.from(new Set(allRooms.flatMap((r) => r.tags)))

  const rooms = allRooms
    .filter((r) => r.title.toLowerCase().includes(query.trim().toLowerCase()))
    .filter((r) => !activeTag || r.tags.includes(activeTag))
    .sort((a, b) => {
      if (sort === 'recent') return b.createdAt.localeCompare(a.createdAt)
      if (sort === 'trending') return b.activity - a.activity
      return 0
    })

  return (
    <div className="min-h-screen">
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle menu"
        aria-expanded={sidebarOpen}
        className="fixed left-4 top-4 z-30 flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border-2 border-parchment bg-night transition hover:border-ember hover:shadow-lg hover:shadow-ember/20"
      >
        <span className={`h-0.5 w-5 rounded bg-parchment transition-all duration-300 ${sidebarOpen ? 'translate-y-2 rotate-45' : ''}`} />
        <span className={`h-0.5 w-5 rounded bg-parchment transition-all duration-300 ${sidebarOpen ? 'opacity-0' : ''}`} />
        <span className={`h-0.5 w-5 rounded bg-parchment transition-all duration-300 ${sidebarOpen ? '-translate-y-2 -rotate-45' : ''}`} />
      </button>

      <Sidebar open={sidebarOpen} sort={sort} onSort={setSort} />

      <div className={`transition-[padding] duration-300 ${sidebarOpen ? 'md:pl-64' : ''}`}>
        <main className="mx-auto max-w-6xl px-4 pb-16 pt-20 sm:px-8">
          <Link href="/" className="text-sm text-mist transition hover:text-ember">← Home</Link>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search room titles..."
            aria-label="Search room titles"
            className="mt-4 w-full rounded-full border-2 border-deep bg-night px-5 py-3 text-lg text-parchment placeholder:text-mist focus:border-violet focus:outline-none focus:ring-2 focus:ring-violet"
          />

          {allTags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                  aria-pressed={activeTag === tag}
                  className={`rounded-full border px-3 py-1 text-xs transition ${
                    activeTag === tag
                      ? 'border-ember bg-ember text-ink'
                      : 'border-line text-mist hover:border-ember hover:text-ember'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          )}

          {!loading && (
            <p className="mt-6 text-sm text-mist">
              {rooms.length} {rooms.length === 1 ? 'room' : 'rooms'}
            </p>
          )}

        <section className="mt-4 columns-1 gap-6 sm:columns-2 lg:columns-3">
            {rooms.map((room, i) => (
                <RoomCard key={room.id} room={room} index={i} />
            ))}
            {loading && [0, 1, 2].map((i) => <RoomCardSkeleton key={i} />)}
        </section>
        {loading && <p role="status" className="sr-only">Loading rooms</p>}
        {!loading && rooms.length === 0 && <p className="text-mist">No rooms match your search.</p>}
        </main>
      </div>
    </div>
  )
}