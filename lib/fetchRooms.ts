import { createClient } from '@/utils/supabase/client'
import type { Room } from '@/lib/types'

type RoomRow = {
  id: string
  title: string
  description: string | null
  created_at: string
  room_tags: { tag: string }[]
  posts: { body: string; created_at: string }[]
}

export async function fetchRooms(limit?: number): Promise<Room[]> {
  const supabase = createClient()

  let query = supabase
    .from('rooms')
    .select('id, title, description, type, created_at, room_tags(tag), posts(body, created_at)')
    .order('created_at', { ascending: false })
    .order('created_at', { ascending: true, referencedTable: 'posts' })
    .limit(1, { referencedTable: 'posts' })

  if (limit) query = query.limit(limit)

  const { data, error } = await query
  if (error) {
    console.error(error.message)
    return []
  }

  return ((data ?? []) as unknown as RoomRow[]).map((r) => ({
    id: r.id,
    title: r.title,
    description: r.description ?? '',
    tags: r.room_tags.map((t) => t.tag),
    createdAt: r.created_at,
    activity: 0,
    firstPost: r.posts[0]?.body ?? null,
  }))
}