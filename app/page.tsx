'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/utils/supabase/client'
import type { Room } from '@/lib/types'
import RoomCard from '@/components/RoomCard'
import Sidebar, { type SortMode } from '@/components/Sidebar'
import { PlusSquareIcon, SearchIcon, HelpIcon, ChevronDownIcon } from '@/components/icons'
import Image from 'next/image'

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
  const [scrolled, setScrolled] = useState(false)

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
  
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.7)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
}, [])

  function openSearch() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setSearchOpen(true)
  }

  function scrollToRooms() {
    document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' })
  }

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
    <button
      onClick={() => setSidebarOpen(!sidebarOpen)}
      aria-label="Toggle menu"
      aria-expanded={sidebarOpen}
      className="fixed left-8 top-8 z-30 flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border-2 border-parchment bg-night transition hover:border-ember hover:shadow-lg hover:shadow-ember/20"
    >
      <span className={`h-0.5 w-5 rounded bg-parchment transition-all duration-300 ${sidebarOpen ? 'translate-y-2 rotate-45' : ''}`} />
      <span className={`h-0.5 w-5 rounded bg-parchment transition-all duration-300 ${sidebarOpen ? 'opacity-0' : ''}`} />
      <span className={`h-0.5 w-5 rounded bg-parchment transition-all duration-300 ${sidebarOpen ? '-translate-y-2 -rotate-45' : ''}`} />
    </button>

    <Sidebar open={sidebarOpen} sort={sort} onSort={setSort} />

    {/* Slim bar: slides in after you scroll past the hero */}
    <div
      inert={!scrolled}
      className={`fixed inset-x-0 top-0 z-10 flex items-center justify-between gap-3 rounded-b-3xl border-b-2 border-deep bg-deep/95 py-2 pl-16 pr-4 shadow-lg shadow-deep/30 backdrop-blur transition-transform duration-300 ${
        scrolled ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <span className="font-serif text-xl text-white">Realms</span>
      <nav className="flex items-center gap-1 text-white">
        <Link
          href="/rooms/new"
          aria-label="Create a new room"
          title="Create a new room"
          className="rounded-full p-2 transition hover:bg-white/15"
        >
          <PlusSquareIcon />
        </Link>
        <button
          onClick={openSearch}
          aria-label="Search rooms"
          title="Search rooms"
          className="rounded-full p-2 transition hover:bg-white/15"
        >
          <SearchIcon />
        </button>
        <Link
          href="/tutorial"
          aria-label="Tutorial"
          title="Tutorial"
          className="rounded-full p-2 transition hover:bg-white/15"
        >
          <HelpIcon />
        </Link>
        <Link href="/about" className="ml-2 text-sm transition hover:text-violet">
          About Realms
        </Link>
      </nav>
    </div>

    <main className={`transition-[padding] duration-300 ${sidebarOpen ? 'md:pl-64' : ''}`}>
      {/* Hero: fills the whole screen */}
      <header className="relative flex min-h-dvh animate-fade-in flex-col items-center justify-center overflow-hidden rounded-b-[2.5rem] border-b-4 border-deep bg-deep px-6 py-24">
        <Image
          src="/header.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div aria-hidden className="absolute inset-0 bg-deep/55" />

        {/* Floating glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/4 h-72 w-[28rem] -translate-x-1/2"
        >
          <div className="h-full w-full animate-float rounded-full bg-violet/30 blur-3xl" />
        </div>

        <Link
          href="/about"
          className="absolute right-6 top-6 z-10 text-sm text-white transition hover:text-violet"
        >
          About Realms
        </Link>

        <div className="relative text-center">
          <h1 className="font-serif text-5xl text-white drop-shadow-md sm:text-7xl">
            Welcome to <span className="text-violet">Realms</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">
            Realms is a place where writers build worlds and stories together, one turn at a time.
          </p>
        </div>

        <nav className="relative mt-12 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-sm">
          <Link
            href="/rooms/new"
            className="flex items-center gap-2 rounded-full bg-night/90 px-5 py-2.5 text-parchment transition hover:bg-white hover:text-ember"
          >
            <PlusSquareIcon /> Create a New Room
          </Link>
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            aria-expanded={searchOpen}
            className="flex items-center gap-2 rounded-full bg-night/90 px-5 py-2.5 text-parchment transition hover:bg-white hover:text-ember"
          >
            <SearchIcon /> Join an existing room
          </button>
          <Link
            href="/tutorial"
            className="flex items-center gap-2 rounded-full bg-night/90 px-5 py-2.5 text-parchment transition hover:bg-white hover:text-ember"
          >
            <HelpIcon /> Tutorial
          </Link>
        </nav>

        {/* Search panel */}
        <div
          className={`relative grid w-full max-w-2xl transition-[grid-template-rows] duration-300 ${
            searchOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
          }`}
        >
          <div className="overflow-hidden">
            <div className="mt-6 pt-1">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search room titles..."
                className="w-full rounded-full border border-line bg-night px-5 py-3 text-parchment placeholder:text-mist focus:border-ember focus:outline-none focus:ring-2 focus:ring-violet"
              />
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                    className={`rounded-full border px-3 py-1 text-xs transition ${
                      activeTag === tag
                        ? 'border-white bg-white text-ember'
                        : 'border-white/60 text-white hover:bg-white/20'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <button
          onClick={scrollToRooms}
          aria-label="Scroll to rooms"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce rounded-full p-2 text-white/80 transition hover:text-white"
        >
          <ChevronDownIcon />
        </button>
      </header>

      {/* Room grid */}
      <section
        id="rooms"
        className="mt-12 scroll-mt-20 columns-1 gap-6 px-4 pb-12 sm:columns-2 sm:px-8 lg:columns-3"
      >
        {rooms.map((room, i) => (
          <RoomCard key={room.id} room={room} index={i} />
        ))}
      </section>
      {loading && <p className="px-8 text-mist">Loading rooms...</p>}
      {!loading && rooms.length === 0 && (
        <p className="px-8 text-mist">No rooms match your search.</p>
      )}
    </main>
  </div>
)}