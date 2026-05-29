import { useState } from 'react'
import toast from 'react-hot-toast'

const links = [
  {
    label: 'Email',
    value: '202518021@dau.ac.in',
    href: 'mailto:202518021@dau.ac.in',
    badge: 'EM',
    color: 'text-brand-orange',
  },
  {
    label: 'LinkedIn',
    value: 'ambujtripathi41',
    href: 'https://linkedin.com/in/ambujtripathi41',
    badge: 'IN',
    color: 'text-brand-blue',
  },
  {
    label: 'GitHub',
    value: 'Shaneat8',
    href: 'https://github.com/Shaneat8',
    badge: 'GH',
    color: 'text-brand-yellow',
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSending(true)
    const subject = `Portfolio contact from ${form.name}`
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    window.location.href = `mailto:202518021@dau.ac.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    toast.success('Opening your email client')
    setSending(false)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <main className="page-wrapper pb-20">
      <div className="pt-10">
        <p className="eyebrow">Let us talk</p>
        <h1 className="section-title mb-2">
          Get in <span className="text-brand-pink">touch.</span>
        </h1>
        <p className="font-body text-lg mb-12 max-w-xl leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Open to internships, collaborations, freelance projects, and thoughtful tech conversations.
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="field-label">Your Name</label>
              <input
                type="text"
                required
                placeholder="Ravi Sharma"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="field-label">Email</label>
              <input
                type="email"
                required
                placeholder="ravi@example.com"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="field-label">Message</label>
              <textarea
                required
                rows={5}
                placeholder="Hey Ambuj, I wanted to..."
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                className="input-field resize-none"
              />
            </div>
            <button type="submit" disabled={sending} className="btn-primary w-full justify-center">
              {sending ? 'Opening...' : 'Send Message'}
            </button>
            <p className="text-xs font-body text-center" style={{ color: 'var(--text-muted)' }}>
              This opens your email client with the message pre-filled.
            </p>
          </form>

          <div className="space-y-4">
            <p className="field-label mb-4">Or reach me directly</p>
            {links.map(({ label, value, href, badge, color }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="card flex items-center gap-4 group no-underline"
              >
                <span className="tool-badge">{badge}</span>
                <div>
                  <p className="text-xs font-body uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>{label}</p>
                  <p className={`font-display font-semibold ${color} group-hover:underline`}>{value}</p>
                </div>
                <span className="ml-auto transition-colors group-hover:text-brand-orange" style={{ color: 'var(--text-muted)' }}>-&gt;</span>
              </a>
            ))}

            <div className="card border-dashed mt-6">
              <p className="text-sm font-body" style={{ color: 'var(--text-secondary)' }}>
                Based in <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Ahmedabad, Gujarat</span><br />
                IST (UTC+5:30). Usually replies within 24 hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
