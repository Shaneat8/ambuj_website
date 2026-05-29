import { useState } from 'react'
import toast from 'react-hot-toast'
import { trackInsight } from '../lib/insights'

export default function UPITool() {
  const [form, setForm] = useState({ id: '', name: '', amount: '', note: '' })

  const upiLink = `upi://pay?pa=${encodeURIComponent(form.id)}&pn=${encodeURIComponent(form.name)}${form.amount ? '&am=' + encodeURIComponent(form.amount) : ''}&tn=${encodeURIComponent(form.note || 'Payment')}&cu=INR`
  const isReady = form.id.trim() && form.name.trim()

  const copy = async () => {
    await navigator.clipboard.writeText(upiLink)
    trackInsight('tool_action', 'upi-copy-link', 'UPI link copied')
    toast.success('UPI link copied')
  }

  return (
    <div className="space-y-4">
      <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
        Generate a shareable UPI deep-link for PhonePe, GPay, Paytm, and other UPI apps.
      </p>
      <div className="grid grid-cols-1 gap-3">
        {[
          { key: 'id', label: 'UPI ID *', placeholder: 'yourname@upi', type: 'text' },
          { key: 'name', label: 'Payee Name *', placeholder: 'Ambuj Tripathi', type: 'text' },
          { key: 'amount', label: 'Amount optional', placeholder: '100', type: 'number' },
          { key: 'note', label: 'Note optional', placeholder: 'For coffee', type: 'text' },
        ].map(({ key, label, placeholder, type }) => (
          <div key={key}>
            <label className="field-label">{label}</label>
            <input
              type={type}
              placeholder={placeholder}
              value={form[key]}
              onChange={e => setForm({ ...form, [key]: e.target.value })}
              className="input-field"
            />
          </div>
        ))}
      </div>

      {isReady && (
        <div className="output-box">
          <p className="field-label mb-2">Generated Link</p>
          <p className="text-xs font-mono text-brand-yellow break-all">{upiLink}</p>
          <button onClick={copy} className="mt-3 btn-outline text-sm py-2 w-full justify-center">
            Copy Link
          </button>
        </div>
      )}
    </div>
  )
}
