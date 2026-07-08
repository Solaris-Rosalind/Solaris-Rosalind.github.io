'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/',        label: 'Home' },
  { href: '/about',   label: 'About' },
  { href: 'https://github.com/Solaris-Rosalind', label: 'GitHub', external: true },
  { href: '/resume',  label: 'Resume' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      background: 'rgba(10,10,18,0.85)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)',
      padding: '0 2rem',
      height: '60px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      {/* Name — left */}
      <Link href="/" style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontWeight: 600,
        fontSize: '1.1rem',
        color: 'var(--pink)',
        textDecoration: 'none',
        letterSpacing: '-0.01em',
      }}>
        Solaris Rosalind
      </Link>

      {/* Nav links — right */}
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        {links.map(link => {
          const isActive = !link.external && pathname === link.href
          return link.external ? (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.9rem',
                color: 'var(--muted)',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--pink)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
            >
              {link.label}
            </a>
          ) : (
            <Link
              key={link.href}
              href={link.href}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.9rem',
                color: isActive ? 'var(--pink)' : 'var(--muted)',
                textDecoration: 'none',
                transition: 'color 0.2s',
                borderBottom: isActive ? '1px solid var(--pink)' : '1px solid transparent',
                paddingBottom: '2px',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--pink)')}
              onMouseLeave={e => (e.currentTarget.style.color = isActive ? 'var(--pink)' : 'var(--muted)')}
            >
              {link.label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
