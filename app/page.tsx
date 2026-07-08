import Starfield from '@/components/Starfield'
import ProjectCard from '@/components/ProjectCard'
import { projects } from '@/lib/projects'

export default function Home() {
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
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '2rem',
          display: 'grid',
          gridTemplateColumns: '280px 1fr',
          gap: '3rem',
          alignItems: 'start',
        }}>
          {/* Left — Photo + intro */}
          <div style={{
            position: 'sticky',
            top: '80px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.5rem',
          }}>
            {/* Photo placeholder */}
            <div style={{
              width: '200px',
              height: '200px',
              borderRadius: '50%',
              background: 'var(--elevated)',
              border: '2px solid var(--pink)',
              boxShadow: '0 0 32px rgba(255,134,193,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}>
              <span style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '3rem',
                color: 'var(--pink)',
                opacity: 0.4,
              }}>SR</span>
            </div>

            {/* Name + title */}
            <div style={{ textAlign: 'center' }}>
              <h1 style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: '1.4rem',
                color: 'var(--text)',
                marginBottom: '0.4rem',
              }}>
                Solaris Rosalind
              </h1>
              <p style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.75rem',
                color: 'var(--pink)',
                opacity: 0.8,
              }}>
                Software Engineer
              </p>
            </div>

            {/* Tagline */}
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.85rem',
              color: 'var(--muted)',
              textAlign: 'center',
              lineHeight: 1.6,
            }}>
              I build things that listen — real-time audio systems, data pipelines, and software that turns signals into meaning.
            </p>

            {/* Skills pills */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.4rem',
              justifyContent: 'center',
            }}>
              {['C++', 'Python', 'OpenGL', 'SQL', 'Snowflake', 'Bash', 'Git'].map(s => (
                <span key={s} style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.7rem',
                  color: 'var(--muted)',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: '4px',
                  padding: '0.2rem 0.5rem',
                }}>
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Right — Projects */}
          <div>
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
              Projects
            </h2>
            {projects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
