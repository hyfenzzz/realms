import Link from 'next/link'
import type { Room } from '@/lib/types'

const HEIGHTS = ['min-h-60', 'min-h-80', 'min-h-64']

export default function RoomCard({ room, index = 0 }: { room: Room; index?: number }) {
  return (
    <Link
      href={`/rooms/${room.id}`}
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
      className={`mb-6 block break-inside-avoid animate-fade-up rounded-3xl border border-line bg-night p-6 transition duration-300 hover:-translate-y-1 hover:border-ember/60 hover:shadow-xl hover:shadow-ember/10 ${HEIGHTS[index % HEIGHTS.length]}`}
    >
      <h2 className="font-serif text-2xl text-parchment">{room.title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-mist">{room.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {room.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-dusk px-2.5 py-0.5 text-xs text-ember-soft">
            {tag}
          </span>
        ))}
      </div>
    </Link>
  )
}