'use client'
import { useState } from 'react'
import Link from 'next/link'
import { mockRooms } from '@/lib/mockRooms'
import RoomCard from '@/components/RoomCard'
import Sidebar, { type SortMode } from '@/components/Sidebar'

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const [sort, setSort] = useState<SortMode>('all')

  const allTags = Array.from(new Set(mockRooms.flatMap((r) => r.tags)))

  const rooms = mockRooms
    .filter((r) => r.title.toLowerCase().includes(query.toLowerCase()))
    .filter((r) => !activeTag || r.tags.includes(activeTag))
    .sort((a, b) => {
      if (sort === 'recent') return b.createdAt.localeCompare(a.createdAt)
      if (sort === 'trending') return b.activity - a.activity
      return 0
    })

  return (
    <div className="flex min-h-screen bg-gray-50 text-black">
      {/* Hamburger button, always visible in the top-left corner */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle menu"
        className="fixed left-4 top-4 z-10 flex h-11 w-11 flex-col items-center justify-center gap-1 rounded-full border border-black bg-white"
      >
        <span className="h-0.5 w-5 bg-black" />
        <span className="h-0.5 w-5 bg-black" />
        <span className="h-0.5 w-5 bg-black" />
      </button>

      {sidebarOpen && <Sidebar sort={sort} onSort={setSort} />}

      <main className="flex-1 p-4 pt-20">
        {/* Hero box */}
        <section className="relative rounded border border-black bg-white p-6">
          <Link href="/about" className="absolute right-6 top-4">
            About Realms
          </Link>
          <h1 className="py-10 text-center text-4xl">Welcome to Realms</h1>
          <div className="flex justify-center gap-8 text-sm">
            <Link href="/rooms/new" className="hover:underline">
              Create New Room
            </Link>
            <button onClick={() => setSearchOpen(!searchOpen)} className="hover:underline">
              Join An Existing Room
            </button>
          </div>

          {/* Search panel, hidden until "Join An Existing Room" is clicked */}
          {searchOpen && (
            <div className="mt-6 border-t pt-4">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search room titles..."
                className="w-full rounded border border-black p-2"
              />
              <div className="mt-3 flex flex-wrap gap-2">
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                    className={`rounded-full border px-3 py-1 text-xs ${
                      activeTag === tag ? 'bg-black text-white' : ''
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Room grid: columns let cards have different heights, like your wireframe */}
        <section className="mt-6 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
          {rooms.length === 0 && <p>No rooms match your search.</p>}
        </section>
      </main>
    </div>
  )
}