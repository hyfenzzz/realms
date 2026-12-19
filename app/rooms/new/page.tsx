import Link from 'next/link'

export default function NewRoom() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <Link href="/" className="text-sm underline">← Back</Link>
      <h1 className="mt-4 text-3xl font-bold">Create a New Room</h1>
      <p className="mt-4">The room creation form will go here.</p>
    </main>
  )
}