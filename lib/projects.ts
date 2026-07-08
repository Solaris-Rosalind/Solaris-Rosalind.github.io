export interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  tech: string[]
  github: string
  demo?: string
  video?: string
  image?: string
}

export const projects: Project[] = [
  {
    id: 'torus',
    title: 'Audio-Reactive Torus Knot Visualizer',
    subtitle: 'C++ · OpenGL · GLSL',
    description:
      'A real-time 3D audio visualizer built from scratch in C++ and OpenGL. Instead of using an FFT library, I implemented three second-order biquad bandpass filters to extract bass, mid, and treble energy from a live audio stream. Band values drive a wave that propagates across a parametric torus knot mesh, displacing geometry and shifting color in real time. Thread-safe atomics handle communication between the audio callback thread and the render loop. GLSL shaders implement Phong lighting with audio-driven vertex displacement and emissive glow at the wave front.',
    tech: ['C++', 'OpenGL', 'GLSL', 'CMake', 'miniaudio'],
    github: 'https://github.com/Solaris-Rosalind/audio-reactive-torus',
  },
  {
    id: 'marathon',
    title: 'Marathon Database Analytics System',
    subtitle: 'Snowflake · SQL',
    description:
      'A full ETL pipeline and analytics system built in Snowflake for a marathon race database. I normalized three inconsistently structured source tables into a unified third-normal-form schema using window functions for deduplication, CASE statements for data standardization, and business logic for corral assignment. Analytical queries use CTEs, multi-table JOINs, and aggregations to answer business questions around merchandise profitability, elite runner demographics by state, and event financial efficiency — revealing that 8 of 26 race events operated at a net loss.',
    tech: ['Snowflake', 'SQL', 'ETL', 'Data Modeling'],
    github: 'https://github.com/Solaris-Rosalind/SQL-Database-Systems-Milestones',
  },
  {
    id: 'euler',
    title: 'Project Euler Solutions',
    subtitle: 'Python',
    description:
      'Working through Project Euler problems in Python — a collection of mathematical and algorithmic challenges that require more than just coding knowledge. Each solution is an exercise in number theory, combinatorics, and efficient algorithm design.',
    tech: ['Python', 'Algorithms', 'Mathematics'],
    github: 'https://github.com/Solaris-Rosalind',
  },
]
