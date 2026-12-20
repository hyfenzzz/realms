'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { fetchRooms } from '@/lib/fetchRooms'
import type { Room } from '@/lib/types'
import RoomCard from '@/components/RoomCard'
import { PlusSquareIcon, SearchIcon, HelpIcon, ChevronDownIcon } from '@/components/icons'
import RoomCardSkeleton from '@/components/RoomCardSkeleton'

export default function Home() {
  const [rooms, setRooms] = useState<Room[]>([])
  const [loading, setLoading] = useState(true)
  const [headerGone, setHeaderGone] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  // Featured rooms: the first three (placeholder for "trending")
  useEffect(() => {
    fetchRooms(3).then((r) => {
      setRooms(r)
      setLoading(false)
    })
  }, [])

  // Hide the scrollbar on this page only
  useEffect(() => {
    document.documentElement.classList.add('no-scrollbar')
    return () => document.documentElement.classList.remove('no-scrollbar')
  }, [])

  // Mark the header inert once it has scrolled completely out of view
  useEffect(() => {
    const header = headerRef.current
    if (!header) return
    const observer = new IntersectionObserver(([entry]) => {
      setHeaderGone(!entry.isIntersecting)
    })
    observer.observe(header)
    return () => observer.disconnect()
  }, [])

  function scrollPastHeader() {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const h = headerRef.current?.offsetHeight ?? window.innerHeight
    window.scrollTo({ top: h, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <main>
      {/* Fixed background*/}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 bg-[url('/background.jpg')] bg-cover bg-center" />
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 bg-ink/60" />

      {/* The cover: a normal full-screen element that scrolls away natively */}
      <header
        ref={headerRef}
        inert={headerGone}
        className="relative z-10 flex h-dvh flex-col items-center justify-center overflow-hidden border-b-4 border-deep bg-deep px-6 shadow-2xl shadow-deep/40"
      >
        <Image
          src="/header.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="pointer-events-none object-cover object-center"
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-deep/30" />

        <Link
          href="/about"
          className="absolute right-4 top-4 z-20 rounded-full px-3 py-2 text-sm text-white transition hover:bg-white/15 hover:text-violet sm:right-6 sm:top-6"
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
          <Link
            href="/rooms"
            className="flex items-center gap-2 rounded-full bg-night/90 px-5 py-2.5 text-parchment transition hover:bg-white hover:text-ember"
          >
            <SearchIcon /> Join an existing room
          </Link>
          <Link
            href="/tutorial"
            className="flex items-center gap-2 rounded-full bg-night/90 px-5 py-2.5 text-parchment transition hover:bg-white hover:text-ember"
          >
            <HelpIcon /> Tutorial
          </Link>
        </nav>

        <div className="absolute inset-x-0 bottom-5 flex justify-center">
          <button
            onClick={scrollPastHeader}
            aria-label="Scroll down to featured rooms"
            className="animate-bounce rounded-full p-2 text-white/80 transition-colors hover:text-white"
          >
            <ChevronDownIcon />
          </button>
        </div>
      </header>

      {/* Content: pulled up under the header, pinned for one screen of scrolling, then free */}
      <div
        onFocusCapture={() => {
          const h = headerRef.current?.offsetHeight ?? 0
          if (window.scrollY < h) window.scrollTo({ top: h })
        }}
        className="sticky top-0 z-[1] -mt-[100dvh] min-h-dvh px-4 py-16 sm:px-8"
      >
        <h2 className="mb-8 text-center font-serif text-6xl">Featured rooms</h2>

        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          {rooms.map((room, i) => (
            <RoomCard key={room.id} room={room} index={i} />
          ))}
        </div>
        
        {loading && <p role="status" className="sr-only">Loading rooms</p>}
        {!loading && rooms.length === 0 && (
          <p className="mx-auto w-fit rounded-full bg-night/90 px-4 py-2 text-parchment">
            No rooms yet. Create the first one!
          </p>
        )}

        <div className="mt-10 flex justify-center">
          <Link
            href="/rooms"
            className="rounded-full bg-ember px-8 py-3 font-medium text-ink transition hover:-translate-y-0.5 hover:bg-ember-soft"
          >
            Browse all
          </Link>
        </div>
      </div>

      {/* Spacer: extends the page by one screen so the content stays pinned while the header leaves */}
      <div aria-hidden className="h-dvh" />
    </main>
  )
}