export type Room = {
  id: string
  title: string
  description: string
  tags: string[]
  createdAt: string
  activity: number
  firstPost: string | null
}