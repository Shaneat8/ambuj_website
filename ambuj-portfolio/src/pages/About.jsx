const skills = {
  Languages:      ['Python', 'JavaScript', 'C++'],
  'Web Dev':      ['React.js', 'HTML', 'CSS', 'FastAPI'],
  Databases:      ['MySQL', 'SQLite', 'Firebase Firestore'],
  'ML / Data':    ['Scikit-learn', 'Pandas', 'NumPy'],
  'Tools & UX':   ['Git', 'GitHub', 'Figma'],
}

const education = [
  {
    degree: 'M.Sc - Data Science',
    school: 'Dhirubhai Ambani University',
    year: '2025 - Present',
    grade: 'SPI: 8.2',
    color: 'text-brand-orange',
    dot: 'bg-brand-orange',
  },
  {
    degree: 'Bachelor of Computer Applications',
    school: 'GLS University',
    year: '2022 - 2025',
    grade: 'CPI: 9.10',
    color: 'text-brand-yellow',
    dot: 'bg-brand-yellow',
  },
  {
    degree: 'Class XII (CBSE)',
    school: 'Army Public School, Ahmedabad',
    year: '2021',
    grade: '71.0%',
    color: 'text-brand-green',
    dot: 'bg-brand-green',
  },
  {
    degree: 'Class X (CBSE)',
    school: 'Army Public School, Ahmedabad',
    year: '2019',
    grade: '80.2%',
    color: 'text-brand-blue',
    dot: 'bg-brand-blue',
  },
]

const achievements = [
  '98.3 percentile in CMAT examination',
  '5th rank in NFSU Gandhinagar entrance exam (2nd in Army quota)',
  '31st rank for M.Sc Data Science at DA-IICT',
  'Graduated with 9.10 CPI in BCA from GLS University',
]

export default function About() {
  return (
    <main className="page-wrapper pb-20">
      <div className="pt-10">
        <div className="mb-14">
          <p className="eyebrow">About me</p>
          <h1 className="section-title">
            Data mind,<br />
            <span className="text-brand-orange">product instincts.</span>
          </h1>
          <p className="font-body text-lg mt-4 max-w-2xl leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            I am Ambuj Tripathi, an M.Sc Data Science student from Gujarat who likes building
            things that are useful, crisp, and a little bit fun. My sweet spot is the bridge
            between data, clean interfaces, and practical deployment.
          </p>
        </div>

        <section className="mb-16">
          <h2 className="subsection-title">Technical Skills</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="card">
                <p className="font-display font-semibold text-brand-orange text-sm mb-3 uppercase tracking-wider">{category}</p>
                <div className="flex flex-wrap gap-2">
                  {items.map(skill => (
                    <span key={skill} className="tag">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="subsection-title">Education</h2>
          <div className="relative pl-6 space-y-6" style={{ borderLeft: '1px solid var(--border)' }}>
            {education.map(({ degree, school, year, grade, color, dot }) => (
              <div key={degree} className="relative">
                <div className={`absolute -left-[25px] w-3 h-3 rounded-full ${dot} border-2`} style={{ borderColor: 'var(--bg)' }} />
                <div className="card">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display font-bold" style={{ color: 'var(--text-primary)' }}>{degree}</h3>
                      <p className="font-body text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>{school}</p>
                    </div>
                    <div className="text-left sm:text-right">
                      <span className={`font-display font-bold ${color}`}>{grade}</span>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{year}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="subsection-title">Achievements</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {achievements.map((achievement) => (
              <div key={achievement} className="card flex items-start gap-3">
                <span className="text-brand-yellow text-lg mt-0.5" aria-hidden="true">*</span>
                <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{achievement}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="subsection-title">Position of Responsibility</h2>
          <div className="card">
            <div className="flex items-start justify-between flex-wrap gap-3">
              <div>
                <h3 className="font-display font-bold" style={{ color: 'var(--text-primary)' }}>Chess Club Member</h3>
                <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>Dhirubhai Ambani University</p>
                <ul className="text-sm mt-3 space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
                  <li>Managed email communication and tournament coordination</li>
                  <li>Handled event logistics and participant coordination</li>
                </ul>
              </div>
              <span className="text-brand-orange font-display font-bold text-sm">2025 - Present</span>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
