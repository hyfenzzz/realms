'use client'
import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/utils/supabase/client'
import { ensureUser } from '@/lib/ensureUser'
import Loader from '@/components/Loader'

type RoomInfo = {
  id: string
  title: string
  description: string | null
  room_tags: { tag: string }[]
}
type Post = {
  id: string
  body: string
  created_at: string
  profiles: { username: string } | null
}

export default function RoomView({ roomId }: { roomId: string }) {
  const [supabase] = useState(() => createClient())
  const [room, setRoom] = useState<RoomInfo | null | undefined>(undefined) // undefined = loading
  const [posts, setPosts] = useState<Post[]>([])
  const [draft, setDraft] = useState('')
  const [posting, setPosting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadPosts = useCallback(async () => {
    const { data } = await supabase
      .from('posts')
      .select('id, body, created_at, profiles(username)')
      .eq('room_id', roomId)
      .order('created_at', { ascending: true })
    if (data) setPosts(data as unknown as Post[])
  }, [supabase, roomId])

  useEffect(() => {
    supabase
      .from('rooms')
      .select('id, title, description, room_tags(tag)')
      .eq('id', roomId)
      .maybeSingle()
      .then(({ data }) => setRoom((data as unknown as RoomInfo) ?? null))

    loadPosts()

    const channel = supabase
      .channel(`room-${roomId}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'posts', filter: `room_id=eq.${roomId}` },
        () => loadPosts()
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [supabase, roomId, loadPosts])

  async function submitPost() {
    const text = draft.trim()
    if (!text) return
    setPosting(true)
    setError(null)
    try {
      const user = await ensureUser()
      const { error } = await supabase
        .from('posts')
        .insert({ room_id: roomId, author_id: user.id, body: text })
      if (error) throw error
      setDraft('')
      await loadPosts()
    } catch (e) {
      setError((e as { message?: string }).message ?? 'Something went wrong')
    } finally {
      setPosting(false)
    }
  }

if (room === undefined) return <Loader label="Opening the room…" />
if (room === null) {
  return (
    <main className="p-8">
      <p>Room not found.</p>
      <Link href="/" className="text-ember underline">Back home</Link>
    </main>
  )
}

return (
  <main className="mx-auto max-w-3xl p-6 sm:p-8">
    <Link href="/" className="text-sm text-mist transition hover:text-ember">← Back</Link>

    <header className="mt-4 animate-fade-in">
      <h1 className="font-serif text-4xl">{room.title}</h1>
      <p className="mt-2 text-mist">{room.description}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {room.room_tags.map((t) => (
          <span key={t.tag} className="rounded-full bg-dusk px-2.5 py-0.5 text-xs text-ember-soft">{t.tag}</span>
        ))}
      </div>
    </header>

    <section className="mt-8 space-y-4">
      {posts.map((p) => (
        <article key={p.id} className="animate-fade-up rounded-xl border border-line bg-night p-5">
          <p className="whitespace-pre-wrap font-serif text-lg leading-relaxed">{p.body}</p>
          <p className="mt-3 text-xs text-mist">
            <span className="text-ember-soft">{p.profiles?.username ?? 'Unknown'}</span>
            {' · '}
            {new Date(p.created_at).toLocaleString()}
          </p>
        </article>
      ))}
      {posts.length === 0 && <p className="text-mist">No posts yet. Be the first!</p>}
    </section>

    <section className="mt-8 rounded-xl border border-line bg-night p-5">
      <textarea
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        rows={5}
        maxLength={5000}
        placeholder="Write your post..."
        className="w-full resize-y rounded-lg border border-line bg-ink p-3 font-serif text-lg text-parchment placeholder:text-mist focus:border-ember focus:outline-none focus:ring-1 focus:ring-ember"
      />
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-mist">{draft.length} / 5000</span>
        <button
          onClick={submitPost}
          disabled={posting || !draft.trim()}
          className="rounded-full bg-ember px-5 py-2 text-sm font-medium text-ink transition hover:bg-ember-soft disabled:cursor-not-allowed disabled:opacity-40"
        >
          {posting ? 'Posting...' : 'Post'}
        </button>
      </div>
      {error && <p className="mt-3 text-sm text-danger">{error}</p>}
    </section>
  </main>
)}