import Starfield from '@/components/Starfield'

export default function About() {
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
          maxWidth: '720px',
          margin: '0 auto',
          padding: '3rem 2rem',
        }}>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 600,
            fontSize: '0.75rem',
            color: 'var(--pink)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '2rem',
            opacity: 0.7,
          }}>
            About
          </h2>

          <h1 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: '2.5rem',
            color: 'var(--text)',
            lineHeight: 1.15,
            marginBottom: '2.5rem',
            letterSpacing: '-0.02em',
          }}>
            I have always been drawn to the things you can hear but not quite see.
          </h1>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            fontFamily: "'Inter', sans-serif",
            fontSize: '1rem',
            color: 'var(--muted)',
            lineHeight: 1.8,
          }}>
            <p>
              There is something about audio — the way a bassline can arrive before you consciously register it, 
              the way a room changes when music fills it — that has always felt like a problem worth solving with 
              software. Not recorded, not reproduced, but <em style={{ color: 'var(--pink)' }}>understood</em>. 
              Analyzed. Turned into something you can see and touch and interact with.
            </p>

            <p>
              That curiosity is what led me to build an audio-reactive visualizer from scratch in C++ and OpenGL — 
              implementing biquad bandpass filters by hand rather than reaching for an FFT library, because I wanted 
              to understand exactly how the music becomes data. Bass at 80 Hz, mids at 1 kHz, treble at 8 kHz — 
              three windows into a waveform, smoothed and threaded safely into a render loop that turns them into 
              light and geometry in real time.
            </p>

            <p>
              I hold a Bachelor of Science in Computer Science from Oklahoma State University, where I studied 
              operating systems, computer systems, computer security, database design, and C/C++ programming. 
              I also hold a Python Programming certificate from Cornell University. My technical foundation spans 
              systems-level C++ and OpenGL, data engineering in Snowflake and SQL, scripting in Python and Bash, 
              and version control with Git.
            </p>

            <p>
              Before and during my degree, I spent years in operations leadership — managing inventory systems, 
              analyzing KPIs, performing root-cause analysis on discrepancies, and driving measurable improvements 
              across data-driven workflows. I improved department inventory accuracy to 98.2% and reduced 
              out-of-stock occurrences by 38%. That work taught me something that no classroom could: that the 
              distance between data and decision is exactly where good software lives.
            </p>

            <p>
              I am drawn to roles where precision matters — where timing, concurrency, and signal integrity are 
              not abstract concepts but engineering requirements. Audio systems, embedded software, real-time 
              graphics, data pipelines. The closer the software is to the signal, the more interesting the 
              problem becomes.
            </p>

          </div>

          {/* Skills section */}
          <div style={{ marginTop: '3rem' }}>
            <h3 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: '0.75rem',
              color: 'var(--pink)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '1.25rem',
              opacity: 0.7,
            }}>
              Technical Skills
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { label: 'Languages', items: ['C', 'C++', 'Python', 'SQL', 'JavaScript', 'Bash', 'PowerShell', 'Java'] },
                { label: 'Graphics & Systems', items: ['OpenGL', 'GLSL', 'Linux/Unix', 'CMake', 'Real-time Systems'] },
                { label: 'Data & Cloud', items: ['Snowflake', 'ETL Pipelines', 'Data Modeling', 'Database Design'] },
                { label: 'Tools', items: ['Git', 'Scrum', 'VS Code', 'CLion'] },
                { label: 'Knowledge Areas', items: ['Computer Security', 'Information Assurance', 'Operating Systems', 'Cryptography'] },
              ].map(group => (
                <div key={group.label} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.72rem',
                    color: 'var(--purple)',
                    minWidth: '140px',
                    paddingTop: '0.25rem',
                    flexShrink: 0,
                  }}>
                    {group.label}
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {group.items.map(item => (
                      <span key={item} style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.82rem',
                        color: 'var(--text)',
                        background: 'var(--surface)',
                        border: '1px solid var(--border)',
                        borderRadius: '4px',
                        padding: '0.2rem 0.6rem',
                      }}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
