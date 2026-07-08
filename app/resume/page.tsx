import Starfield from '@/components/Starfield'

export default function Resume() {
  return (
    <>
      <Starfield />
      <div style={{
        position: 'relative',
        zIndex: 1,
        minHeight: '100vh',
        paddingTop: '80px',
        paddingBottom: '4rem',
      }}>
        <div style={{
          maxWidth: '900px',
          margin: '0 auto',
          padding: '3rem 2rem',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '2rem',
          }}>
            <h2 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: '0.75rem',
              color: 'var(--pink)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              opacity: 0.7,
            }}>
              Resume
            </h2>
            <a
              href="/Resume.pdf"
              download
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '0.85rem',
                fontWeight: 500,
                color: 'var(--bg)',
                background: 'var(--pink)',
                padding: '0.5rem 1.25rem',
                borderRadius: '6px',
                textDecoration: 'none',
                transition: 'opacity 0.2s',
              }}
            >
              Download PDF ↓
            </a>
          </div>

          {/* PDF embed */}
          <div style={{
            borderRadius: '12px',
            overflow: 'hidden',
            border: '1px solid var(--border)',
            boxShadow: '0 0 32px rgba(255,134,193,0.08)',
          }}>
            <iframe
              src="/Resume.pdf"
              style={{
                width: '100%',
                height: '85vh',
                border: 'none',
                display: 'block',
              }}
              title="Solaris Rosalind Resume"
            />
          </div>
        </div>
      </div>
    </>
  )
}
