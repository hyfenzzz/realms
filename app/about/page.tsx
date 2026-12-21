import Link from 'next/link'

export default function About() {
  return (
    <main className="mx-auto max-w-2xl animate-fade-up p-8">
      <Link href="/" className="text-sm text-mist transition hover:text-ember">← Back</Link>
      <h1 className="mt-4 font-serif text-4xl">About Realms</h1>
      <p className="mt-4 leading-relaxed text-mist">
        Realms is a place for writers to build worlds and stories together, one turn at a time.
      </p>
      
      <p className="mt-4 leading-relaxed text-mist">
        Anyone and everyone can create a room with its own themes, universes, power systems or even existing characters. Collaborate in real time by adding posts to the room you want to contribute to.
      </p>
      <h2 className="mt-8 font-serif text-2xl">Credits</h2>
      <p className="mt-2 text-mist">Created by hyfenzzz.</p>
    </main>
  )
}