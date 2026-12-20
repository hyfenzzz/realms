import Link from 'next/link'

const GROUPS = [
  {
    title: 'Explore',
    links: [
      { label: 'Browse rooms', href: '/rooms' },
      { label: 'Create a room', href: '/rooms/new' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { label: 'Tutorial', href: '/tutorial' },
      { label: 'About Realms', href: '/about' },
    ],
  },
]

const CONTACT_EMAIL = 'hynanix@gmail.com'

export default function Footer() {
  return (
    <footer className="relative z-[1] mt-16  border-t-4 border-violet/40 bg-deep text-white">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand + contact */}
          <div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/75">
              A place where writers build worlds and stories together, one turn at a time.
            </p>
            <p className="mt-4 text-sm text-white/75">
              Contact:{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-white underline decoration-violet/60 underline-offset-4 transition hover:text-violet"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>

          {/* Link groups */}
          {GROUPS.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h3 className="text-xs uppercase tracking-widest text-violet">{group.title}</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-white/80 transition hover:text-white hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom row: notice + copyright */}
        <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>Rooms and stories are created and written by Realms users.</p>
          <p>© 2026 Realms</p>
        </div>
      </div>
    </footer>
  )
}