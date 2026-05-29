// src/components/ProjectCard.jsx
import { trackInsight } from '../lib/insights'
import { trackInsight } from '../lib/insights'
export default function ProjectCard({ title, description, tags, github, accentColor = 'brand-orange', meta = 'Project' }) {
  const accents = {
    'brand-orange': 'bg-brand-orange',
    'brand-green': 'bg-brand-green',
    'brand-yellow': 'bg-brand-yellow',
    'brand-blue': 'bg-brand-blue',
    'brand-pink': 'bg-brand-pink',
    'brand-purple': 'bg-brand-purple',
  }

  return (
    <article className="card group cursor-default">
      <div className="flex items-start justify-between mb-3">
        <div
          className={`w-2 h-8 rounded-full ${
            accents[accentColor] ?? accents['brand-orange']
          } mr-4 mt-1 shrink-0`}
        />

        <div className="flex-1">
          
          <p className="field-label mb-1">{meta}</p>

          <h3
          onClick={() => trackInsight('project_click', title, title)}
            className="font-display font-bold text-lg group-hover:text-brand-orange transition-colors"
            style={{ color: 'var(--text-primary)' }}
          >
            {title}
          </h3>

          <p
            className="font-body text-sm mt-1 leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {description}
          </p>
        </div>

        {github && (
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackInsight('project_click', title, title)}
            className="ml-4 shrink-0 hover:text-brand-orange transition-colors"
            style={{ color: 'var(--text-muted)' }}
            aria-label="GitHub repo"
          >
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </a>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mt-4 ml-6">
        {tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
    </article>
  )
}