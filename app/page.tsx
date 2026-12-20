'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/utils/supabase/client'
import type { Room } from '@/lib/types'
import RoomCard from '@/components/RoomCard'
import Sidebar, { type SortMode } from '@/components/Sidebar'

type RoomRow = {
  id: string
  title: string
  description: string | null
  created_at: string
  room_tags: { tag: string }[]
}

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const [sort, setSort] = useState<SortMode>('all')
  const [allRooms, setAllRooms] = useState<Room[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const supabase = createClient()
    supabase
      .from('rooms')
      .select('id, title, description, created_at, room_tags(tag)')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (error) console.error(error.message)
        const rows = (data ?? []) as unknown as RoomRow[]
        setAllRooms(
          rows.map((r) => ({
            id: r.id,
            title: r.title,
            description: r.description ?? '',
            tags: r.room_tags.map((t) => t.tag),
            createdAt: r.created_at,
            activity: 0, // real "trending" comes later
          }))
        )
        setLoading(false)
      })
  }, [])

  const allTags = Array.from(new Set(allRooms.flatMap((r) => r.tags)))

  const rooms = allRooms
    .filter((r) => r.title.toLowerCase().includes(query.toLowerCase()))
    .filter((r) => !activeTag || r.tags.includes(activeTag))
    .sort((a, b) => {
      if (sort === 'recent') return b.createdAt.localeCompare(a.createdAt)
      if (sort === 'trending') return b.activity - a.activity
      return 0
    })

  return (
  <div className="min-h-screen">
    {/* Hamburger that morphs into an X */}
    <button
      onClick={() => setSidebarOpen(!sidebarOpen)}
      aria-label="Toggle menu"
      aria-expanded={sidebarOpen}
      className="fixed left-4 top-4 z-30 flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-line bg-night transition hover:border-ember hover:shadow-lg hover:shadow-ember/20"
    >
      <span className={`h-0.5 w-5 rounded bg-parchment transition-all duration-300 ${sidebarOpen ? 'translate-y-2 rotate-45' : ''}`} />
      <span className={`h-0.5 w-5 rounded bg-parchment transition-all duration-300 ${sidebarOpen ? 'opacity-0' : ''}`} />
      <span className={`h-0.5 w-5 rounded bg-parchment transition-all duration-300 ${sidebarOpen ? '-translate-y-2 -rotate-45' : ''}`} />
    </button>

    <Sidebar open={sidebarOpen} sort={sort} onSort={setSort} />

    {/* Main content slides right when the sidebar opens (desktop) */}
    <main className={`p-4 pt-20 transition-[padding] duration-300 ${sidebarOpen ? 'md:pl-64' : ''}`}>
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-line bg-night p-6 animate-fade-in">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-violet/20 blur-3xl"
        />
        <Link href="/about" className="absolute right-6 top-4 text-sm text-mist transition hover:text-ember">
          About Realms
        </Link>

        <h1 className="relative py-10 text-center font-serif text-4xl sm:text-5xl">
          Welcome to <span className="text-ember">Realms</span>
        </h1>

        <div className="relative flex flex-wrap justify-center gap-3 text-sm">
          <Link
            href="/rooms/new"
            className="rounded-full bg-ember px-5 py-2 font-medium text-ink transition hover:-translate-y-0.5 hover:bg-ember-soft"
          >
            Create New Room
          </Link>
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="rounded-full border border-line px-5 py-2 transition hover:-translate-y-0.5 hover:border-ember hover:text-ember"
          >
            Join An Existing Room
          </button>
        </div>

        {/* Search panel: smoothly expands and collapses */}
        <div
          className={`relative grid transition-[grid-template-rows] duration-300 ${
            searchOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
          }`}
        >
          <div className="overflow-hidden">
            <div className="mt-6 border-t border-line pt-4">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search room titles..."
                className="w-full rounded-lg border border-line bg-ink p-3 text-parchment placeholder:text-mist focus:border-ember focus:outline-none focus:ring-1 focus:ring-ember"
              />
              <div className="mt-3 flex flex-wrap gap-2">
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setActiveTag(activeTag === tag ? null : tag)}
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
            </div>
          </div>
        </div>
      </section>

      {/* Room grid */}
      <section className="mt-6 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {rooms.map((room, i) => (
          <RoomCard key={room.id} room={room} index={i} />
        ))}
      </section>
      {loading && <p className="mt-6 text-mist">Loading rooms...</p>}
      {!loading && rooms.length === 0 && <p className="mt-6 text-mist">No rooms match your search.</p>}
    </main>
  </div>
)}