import Link from 'next/link'

export default function About() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <Link href="/" className="text-sm underline">← Back</Link>
      <h1 className="mt-4 text-3xl font-bold">About Realms</h1>
      <p className="mt-4">
        Realms is a place for writers to build worlds and stories together, one turn at a time.
      </p>
      <h2 className="mt-8 text-xl font-semibold">Credits</h2>
      <p className="mt-2">Created by hyfenzzz.</p>
    </main>
  )
}