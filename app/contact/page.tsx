'use client'
import Starfield from '@/components/Starfield'

const contacts = [
  {
    label: 'Email',
    value: 'nash.skinner@okstate.edu',
    href: 'mailto:nash.skinner@okstate.edu',
    mono: true,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/nashskinner',
    href: 'https://www.linkedin.com/in/nashskinner',
    mono: false,
  },
  {
    label: 'GitHub',
    value: 'github.com/Solaris-Rosalind',
    href: 'https://github.com/Solaris-Rosalind',
    mono: false,
  },
]

export default function Contact() {
  return (
    <>
      <Starfield />
      <div style={{
        position: 'relative',
        zIndex: 1,
        minHeight: '100vh',
        paddingTop: '80px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div style={{
          maxWidth: '520px',
          width: '100%',
          padding: '2rem',
          textAlign: 'center',
        }}>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 600,
            fontSize: '0.75rem',
            color: 'var(--pink)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '1.5rem',
            opacity: 0.7,
          }}>
            Contact
          </h2>

          <h1 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: '2rem',
            color: 'var(--text)',
            marginBottom: '1rem',
            letterSpacing: '-0.02em',
          }}>
            Let's talk.
          </h1>

          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.95rem',
            color: 'var(--muted)',
            lineHeight: 1.7,
            marginBottom: '3rem',
          }}>
            I'm currently open to software engineering opportunities and actively relocating. 
            If something on this site resonates with work your team is doing, reach out.
          </p>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}>
            {contacts.map(c => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: '10px',
                  padding: '1rem 1.5rem',
                  textDecoration: 'none',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--pink)'
                  e.currentTarget.style.boxShadow = '0 0 16px rgba(255,134,193,0.1)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.72rem',
                  color: 'var(--purple)',
                  minWidth: '70px',
                  textAlign: 'left',
                }}>
                  {c.label}
                </span>
                <span style={{
                  fontFamily: c.mono ? "'JetBrains Mono', monospace" : "'Inter', sans-serif",
                  fontSize: '0.88rem',
                  color: 'var(--text)',
                }}>
                  {c.value}
                </span>
                <span style={{ color: 'var(--pink)', fontSize: '1rem' }}>→</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
