import ProjectCard from '../components/ProjectCard'

const projects = [
  {
    title: 'Customer Support Copilot',
    meta: 'NLP + Retrieval + LLM workflow',
    description:
      'AI-powered support assistant pipeline with document chunking, semantic retrieval, and automated response generation for customer queries.',
    tags: ['Python', 'NLP', 'Retrieval', 'LLM Workflow'],
    github: 'https://github.com/Shaneat8',
    accentColor: 'brand-purple',
  },
  {
    title: 'Redis RDB Analysis',
    meta: 'Systems + persistence benchmarking',
    description:
      'Systems-level Redis experiments around RDB persistence, fork latency, Copy-on-Write amplification, THP behavior, and corruption resilience.',
    tags: ['Redis', 'Systems', 'Benchmarking', 'Persistence'],
    github: 'https://github.com/Shaneat8',
    accentColor: 'brand-blue',
  },
  {
    title: 'Swasthya Seva - Healthcare Management System',
    meta: 'Full-stack healthcare app',
    description:
      'Healthcare platform for appointment booking, management, authentication, and role-based access across admin, doctor, and staff workflows.',
    tags: ['React.js', 'Firebase', 'Firestore', 'Ant Design', 'Figma'],
    github: 'https://github.com/Shaneat8',
    accentColor: 'brand-orange',
  },
  {
    title: 'Disease Classification using Symptoms',
    meta: 'Applied machine learning',
    description:
      'ML workflow for disease prediction using symptom datasets, with preprocessing, feature engineering, model evaluation, and prediction logic.',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'NumPy'],
    github: 'https://github.com/Shaneat8',
    accentColor: 'brand-green',
  },
  {
    title: 'Jain Traders Export Website',
    meta: 'Freelance web project',
    description:
      'Production-ready static business website with responsive HTML, CSS, and JavaScript, delivered against client requirements.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    github: null,
    accentColor: 'brand-yellow',
  },
]

export default function Projects() {
  return (
    <main className="page-wrapper pb-20">
      <div className="pt-10">
        <div className="project-intro">
          <div>
            <p className="eyebrow">My work</p>
            <h1 className="section-title mb-2">
              Practical builds,<br />
              <span className="text-brand-yellow">curious systems.</span>
            </h1>
          </div>
          <p className="font-body text-lg leading-relaxed max-w-xl" style={{ color: 'var(--text-secondary)' }}>
            My projects sit where I naturally like working: useful interfaces, data-heavy
            backends, ML workflows, and systems experiments that answer real questions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 mt-12">
          {projects.map((project, index) => (
            <div key={project.title} className={index < 2 ? 'md:col-span-1' : ''}>
              <ProjectCard {...project} />
            </div>
          ))}
        </div>

        <div className="mt-10 project-note">
          <div>
            <p className="font-display font-bold" style={{ color: 'var(--text-primary)' }}>Next up</p>
            <p className="font-body text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              A games section is planned, so the portfolio can show playful interactive work alongside serious data projects.
            </p>
          </div>
          <a
            href="https://github.com/Shaneat8"
            target="_blank"
            rel="noreferrer"
            className="btn-outline min-h-0 py-2"
          >
            GitHub -&gt;
          </a>
        </div>
      </div>
    </main>
  )
}
