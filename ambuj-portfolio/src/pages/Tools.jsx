import { useState } from 'react'
import QRGenerator from '../tools/QRGenerator'
import UPITool from '../tools/UPITool'
import { trackInsight } from '../lib/insights'

const tools = [
  {
    id: 'qr',
    label: 'QR Generator',
    badge: 'QR',
    description: 'Generate QR codes for links, text, or UPI payments',
    component: <QRGenerator />,
  },
  {
    id: 'upi',
    label: 'UPI Link Maker',
    badge: 'UPI',
    description: 'Create shareable payment deep-links instantly',
    component: <UPITool />,
  },
]

export default function Tools() {
  const [active, setActive] = useState(tools[0].id)
  const current = tools.find(tool => tool.id === active) ?? tools[0]

  const selectTool = (tool) => {
    setActive(tool.id)
    trackInsight('tool_open', tool.id, tool.label)
  }

  return (
    <main className="page-wrapper pb-20">
      <div className="pt-10">
        <p className="eyebrow">Utilities</p>
        <h1 className="section-title mb-2">
          Tools I have <span className="text-brand-green">built.</span>
        </h1>
        <p className="font-body text-lg mb-10 max-w-xl" style={{ color: 'var(--text-secondary)' }}>
          Handy little utilities for shipping faster, sharing cleaner, and avoiding repetitive work.
        </p>

        <div className="grid md:grid-cols-[14rem_1fr] gap-6">
          <aside className="space-y-2">
            {tools.map(tool => (
              <button
                key={tool.id}
                onClick={() => selectTool(tool)}
                className={`tool-tab ${active === tool.id ? 'tool-tab-active' : ''}`}
              >
                <span className="tool-badge">{tool.badge}</span>
                <span>
                  <span className="block font-display font-semibold text-sm">{tool.label}</span>
                  <span className="block text-xs leading-tight mt-0.5" style={{ color: 'var(--text-muted)' }}>{tool.description}</span>
                </span>
              </button>
            ))}

            <div className="rounded-xl px-4 py-3 text-center" style={{ border: '1px dashed var(--border)' }}>
              <p className="text-xs font-body" style={{ color: 'var(--text-muted)' }}>More coming soon</p>
            </div>
          </aside>

          <div className="card">
            <div className="flex items-center gap-3 mb-6 pb-4" style={{ borderBottom: '1px solid var(--border)' }}>
              <span className="tool-badge">{current.badge}</span>
              <div>
                <h2 className="font-display font-bold text-lg" style={{ color: 'var(--text-primary)' }}>{current.label}</h2>
                <p className="text-sm font-body" style={{ color: 'var(--text-secondary)' }}>{current.description}</p>
              </div>
            </div>
            {current.component}
          </div>
        </div>
      </div>
    </main>
  )
}
