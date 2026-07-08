'use client'
import { useState } from 'react'
import { Project } from '@/lib/projects'

export default function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div
      style={{
        background: expanded ? 'var(--elevated)' : 'var(--surface)',
        border: `1px solid ${expanded ? 'var(--pink)' : 'var(--border)'}`,
        borderRadius: '12px',
        overflow: 'hidden',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: expanded ? '0 0 24px rgba(255,134,193,0.12)' : 'none',
        marginBottom: '1rem',
      }}
    >
      {/* Card header — always visible */}
      <button
        onClick={() => setExpanded(!expanded)}
        style={{
          width: '100%',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          padding: '1.25rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          textAlign: 'left',
        }}
      >
        <div>
          <h3 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 600,
            fontSize: '1rem',
            color: 'var(--text)',
            marginBottom: '0.25rem',
          }}>
            {project.title}
          </h3>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.75rem',
            color: 'var(--pink)',
            opacity: 0.8,
          }}>
            {project.subtitle}
          </span>
        </div>

        {/* Expand indicator */}
        <span style={{
          color: 'var(--pink)',
          fontSize: '1.25rem',
          transform: expanded ? 'rotate(45deg)' : 'rotate(0deg)',
          transition: 'transform 0.3s ease',
          lineHeight: 1,
          flexShrink: 0,
          marginLeft: '1rem',
        }}>
          +
        </span>
      </button>

      {/* Expanded content */}
      {expanded && (
        <div style={{
          padding: '0 1.5rem 1.5rem',
          borderTop: '1px solid var(--border)',
        }}>
          {/* Description */}
          <p style={{
            color: 'var(--muted)',
            fontSize: '0.9rem',
            lineHeight: 1.7,
            marginTop: '1.25rem',
            marginBottom: '1.25rem',
          }}>
            {project.description}
          </p>

          {/* Tech tags */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.5rem',
            marginBottom: '1.25rem',
          }}>
            {project.tech.map(t => (
              <span key={t} style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.72rem',
                color: 'var(--purple)',
                background: 'rgba(192,132,252,0.1)',
                border: '1px solid rgba(192,132,252,0.2)',
                borderRadius: '4px',
                padding: '0.2rem 0.6rem',
              }}>
                {t}
              </span>
            ))}
          </div>

          {/* Video embed if available */}
          {project.video && (
            <div style={{
              borderRadius: '8px',
              overflow: 'hidden',
              marginBottom: '1.25rem',
              border: '1px solid var(--border)',
            }}>
              <video
                src={project.video}
                controls
                style={{ width: '100%', display: 'block' }}
              />
            </div>
          )}

          {/* Image if available */}
          {project.image && !project.video && (
            <div style={{
              borderRadius: '8px',
              overflow: 'hidden',
              marginBottom: '1.25rem',
              border: '1px solid var(--border)',
            }}>
              <img
                src={project.image}
                alt={project.title}
                style={{ width: '100%', display: 'block' }}
              />
            </div>
          )}

          {/* GitHub link */}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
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
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            View on GitHub →
          </a>
        </div>
      )}
    </div>
  )
}
