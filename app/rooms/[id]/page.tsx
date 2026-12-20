import { Suspense } from 'react'
import RoomView from '@/components/room/RoomView'

async function RoomContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <RoomView roomId={id} />
}

export default function RoomPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="p-8">Loading room...</p>}>
      <RoomContent params={params} />
    </Suspense>
  )
}