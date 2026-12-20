import { Suspense } from 'react'
import RoomView from '@/components/room/RoomView'
import Loader from '@/components/Loader'

async function RoomContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <RoomView roomId={id} />
}

export default function RoomPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<Loader label="Opening the room…" />}>
      <RoomContent params={params} />
    </Suspense>
  )
}