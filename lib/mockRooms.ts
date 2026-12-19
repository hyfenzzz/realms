export type Room = {
  id: string
  title: string
  description: string
  tags: string[]
  createdAt: string // ISO date
  activity: number // stand-in for "trending"
}

export const mockRooms: Room[] = [
  {
    id: 'fantasy-world',
    title: 'Fantasy World',
    description: 'An open-world original fantasy with an overarching plot. Claim a spot in the queue and continue the story.',
    tags: ['Original', 'Open-World', 'Overarching Plot'],
    createdAt: '2026-12-10',
    activity: 42,
  },
  {
    id: 'my-college-life',
    title: 'My College Life',
    description: 'A slice-of-life story with predetermined characters. Pick one and write their next scene.',
    tags: ['Slice of Life', 'Characters'],
    createdAt: '2026-12-15',
    activity: 18,
  },
  {
    id: 'darkness',
    title: 'Darkness',
    description: 'A poem room. Add a line or stanza on the theme of darkness.',
    tags: ['Poetry', 'Theme'],
    createdAt: '2026-12-18',
    activity: 30,
  },
  {
    id: 'space-crew',
    title: 'Last Ship Out',
    description: 'A sci-fi roleplay about the final crew leaving a dying station.',
    tags: ['Sci-Fi', 'Roleplay'],
    createdAt: '2026-12-12',
    activity: 9,
  },
]