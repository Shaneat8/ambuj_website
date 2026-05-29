import { Link } from 'react-router-dom'
import heroArt from '../assets/hero.png'

const highlights = [
  { label: 'Data Science',   value: 'M.Sc',      color: 'text-brand-orange' },
  { label: 'React Apps',     value: 'Full-stack', color: 'text-brand-yellow' },
  { label: 'ML Pipelines',   value: 'Applied',   color: 'text-brand-green' },
]

const stats = [
  { value: '9.10', label: 'BCA CPI', sub: 'GLS University', color: 'text-brand-orange' },
  { value: '8.2',  label: 'M.Sc SPI', sub: 'DAU',            color: 'text-brand-yellow' },
  { value: '98.3', label: 'CMAT %ile', sub: 'Top 2%',        color: 'text-brand-green' },
]

const skills = [
  'Python', 'React', 'Firebase', 'Machine Learning', 'FastAPI',
  'Scikit-learn', 'Pandas', 'MongoDB', 'Figma', 'Git',
]

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <section className="hero-shell max-w-6xl mx-auto px-4 md:px-8 pt-28 pb-20">
        <div className="grid lg:grid-cols-[1.08fr_0.92fr] gap-12 items-center">
          <div>
            <div className="status-pill animate-fade-up">
              <span className="status-dot" />
              Open to internships and collaborations
            </div>

            <h1
              className="font-display font-extrabold text-5xl md:text-7xl lg:text-8xl tracking-tight leading-none mt-8 animate-fade-up"
              style={{ animationDelay: '0.08s', opacity: 0, animationFillMode: 'forwards', color: 'var(--text-primary)' }}
            >
              Ambuj
              <span className="block gradient-text">Tripathi.</span>
            </h1>

            <p
              className="font-body text-lg md:text-xl max-w-2xl leading-relaxed mt-7 animate-fade-up"
              style={{ animationDelay: '0.16s', opacity: 0, animationFillMode: 'forwards', color: 'var(--text-secondary)' }}
            >
              M.Sc Data Science student at Dhirubhai Ambani University. I build fast web apps,
              practical ML systems, and small tools that turn messy ideas into useful products.
            </p>

            <div
              className="flex flex-wrap gap-4 mt-9 animate-fade-up"
              style={{ animationDelay: '0.24s', opacity: 0, animationFillMode: 'forwards' }}
            >
              <Link to="/projects" className="btn-primary">
                View projects
                <span aria-hidden="true">-&gt;</span>
              </Link>
              <Link to="/tools" className="btn-outline">
                Try tools
              </Link>
              <a href="mailto:202518021@dau.ac.in" className="btn-outline">
                Contact me
              </a>
            </div>
          </div>

          <div
            className="hero-visual animate-fade-up"
            style={{ animationDelay: '0.18s', opacity: 0, animationFillMode: 'forwards' }}
          >
            <div className="hero-art-panel">
              <img src={heroArt} alt="Layered portfolio system illustration" className="hero-art" />
              <div className="signal-card top">
                <span>Now building</span>
                <strong>Reactive web tools</strong>
              </div>
              <div className="signal-card bottom">
                <span>Focus</span>
                <strong>Data + product</strong>
              </div>
            </div>
          </div>
        </div>

        <div
          className="grid sm:grid-cols-3 gap-4 mt-16 animate-fade-up"
          style={{ animationDelay: '0.32s', opacity: 0, animationFillMode: 'forwards' }}
        >
          {highlights.map(({ label, value, color }) => (
            <div key={label} className="metric-card">
              <p className={`font-display font-bold text-xl ${color}`}>{value}</p>
              <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>{label}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mt-5 max-w-3xl">
          {stats.map(({ value, label, color, sub }) => (
            <div key={label} className="card text-center">
              <div className={`font-display font-extrabold text-3xl ${color}`}>{value}</div>
              <div className="font-body text-xs mt-1 font-semibold" style={{ color: 'var(--text-secondary)' }}>{label}</div>
              <div className="font-body text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{sub}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="marquee-strip" aria-label="Technology skills">
        <div className="marquee-track">
          {[...skills, ...skills].map((skill, i) => (
            <span key={`${skill}-${i}`} className="marquee-item">
              <span className="text-brand-orange">+</span>{skill}
            </span>
          ))}
        </div>
      </div>
    </main>
  )
}
