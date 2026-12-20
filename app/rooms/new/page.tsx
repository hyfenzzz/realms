import Link from 'next/link'
import CreateRoomForm from '@/components/room/CreateRoomForm'

export default function NewRoom() {
  return (
    <main className="mx-auto max-w-2xl animate-fade-up p-6 sm:p-8">
      <Link href="/" className="text-sm text-mist transition hover:text-ember">← Back</Link>
      <h1 className="mt-4 font-serif text-4xl">Create a New Room</h1>
      <p className="mt-2 text-mist">Set up a world, a story, or a poem for other writers to join.</p>
      <CreateRoomForm />
    </main>
  )
}