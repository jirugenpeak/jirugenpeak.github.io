export type Project = {
  id: string
  title: string
  description: string
  technologies: string[]
  aiAssisted?: boolean
  githubUrl: string | null
  blogUrl?: string
  liveUrl?: string
}

export const projects: Project[] = [
  {
    id: 'bifrost',
    title: 'Bifrost',
    description: 'Share a Mac trackpad and keyboard with Windows over a paired LAN connection.',
    technologies: ['Go', 'Core Graphics', 'Win32', 'mTLS', 'mDNS'],
    aiAssisted: true,
    githubUrl: 'https://github.com/jirugenpeak/bifrost',
  },
  {
    id: 'project-02',
    title: 'Project 02',
    description: 'Larger batches trade data freshness for write throughput.',
    technologies: ['Kafka', 'Spark', 'Parquet'],
    githubUrl: null,
  },
  {
    id: 'project-03',
    title: 'Project 03',
    description: 'Caching drops repeat reads at the cost of stale results.',
    technologies: ['Read-through Cache', 'TTL', 'Cache Invalidation'],
    githubUrl: null,
  },
]
