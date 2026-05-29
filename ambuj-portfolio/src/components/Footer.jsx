import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-24 py-10 px-4 md:px-8" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-display font-bold text-lg" style={{ color: 'var(--text-primary)' }}>
          <span className="text-brand-orange">A</span>mbuj
          <span className="text-brand-yellow">.</span>
        </p>
        <p className="text-sm font-body text-center" style={{ color: 'var(--text-muted)' }}>
          Built with React + Tailwind. Deployed on Vercel.
        </p>
        <div className="flex items-center gap-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
          <a href="https://github.com/Shaneat8" target="_blank" rel="noreferrer" className="hover:text-brand-orange transition-colors">GitHub</a>
          <a href="https://linkedin.com/in/ambujtripathi41" target="_blank" rel="noreferrer" className="hover:text-brand-orange transition-colors">LinkedIn</a>
          <Link to="/admin" className="hover:text-brand-orange transition-colors">Admin</Link>
        </div>
      </div>
    </footer>
  )
}
