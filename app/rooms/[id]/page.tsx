import { Suspense } from 'react'
import Link from 'next/link'
import { mockRooms } from '@/lib/mockRooms'

async function RoomContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const room = mockRooms.find((r) => r.id === id)

  if (!room) {
    return (
      <main className="p-8">
        <p>Room not found.</p>
        <Link href="/" className="underline">Back home</Link>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-3xl p-8">
      <Link href="/" className="text-sm underline">← Back</Link>
      <h1 className="mt-4 text-3xl font-bold">{room.title}</h1>
      <p className="mt-2">{room.description}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {room.tags.map((t) => (
          <span key={t} className="rounded-full border px-2 py-0.5 text-xs">{t}</span>
        ))}
      </div>
      <div className="mt-8 rounded border p-4">
        Posts and the queue will go here.
      </div>
    </main>
  )
}

export default function RoomPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="p-8">Loading room...</p>}>
      <RoomContent params={params} />
    </Suspense>
  )
}