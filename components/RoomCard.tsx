import Link from 'next/link'
import type { Room } from '@/lib/mockRooms'

export default function RoomCard({ room }: { room: Room }) {
  return (
    <Link
      href={`/rooms/${room.id}`}
      className="mb-4 block break-inside-avoid rounded border border-black bg-white p-5 text-black transition hover:shadow-lg"
    >
      <h2 className="text-2xl">{room.title}</h2>
      <p className="mt-1 text-sm">{room.description}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {room.tags.map((tag) => (
          <span key={tag} className="rounded-full border px-2 py-0.5 text-xs">
            {tag}
          </span>
        ))}
      </div>
    </Link>
  )
}