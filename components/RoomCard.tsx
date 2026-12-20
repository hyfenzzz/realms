import Link from 'next/link'
import type { Room } from '@/lib/types'

export default function RoomCard({ room, index = 0 }: { room: Room; index?: number }) {
  return (
    <Link
      href={`/rooms/${room.id}`}
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
      className="group mb-6 block break-inside-avoid animate-fade-up overflow-hidden rounded-3xl border-4 border-deep bg-night transition duration-300 hover:-translate-y-1 hover:border-violet hover:shadow-xl hover:shadow-deep/25"
    >
      {/* Upper section: dark fill */}
      <div className="bg-deep p-6 text-white">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-serif text-2xl">{room.title}</h2>
        </div>

        {room.description && (
          <p className="mt-2 text-sm leading-relaxed text-white/80">{room.description}</p>
        )}

        {room.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {room.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs text-white">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Lower section: only exists when the room has a post */}
      {room.firstPost && (
        <div className="p-6">
          <p className="mt-2 line-clamp-5 whitespace-pre-line font-serif leading-relaxed text-parchment">
            {room.firstPost}
          </p>
        </div>
      )}
    </Link>
  )
}