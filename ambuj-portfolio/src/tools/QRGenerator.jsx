import { useState } from 'react'
import { QRCodeCanvas } from 'qrcode.react'
import toast from 'react-hot-toast'
import { trackInsight } from '../lib/insights'

export default function QRGenerator() {
  const [mode, setMode] = useState('link')
  const [url, setUrl] = useState('')
  const [upi, setUpi] = useState({ id: '', name: '', amount: '', note: '' })
  const [size, setSize] = useState(220)
  const [fgColor, setFgColor] = useState('#ffffff')
  const [bgColor, setBgColor] = useState('#0a0a0a')

  const upiString = `upi://pay?pa=${encodeURIComponent(upi.id)}&pn=${encodeURIComponent(upi.name)}${upi.amount ? '&am=' + encodeURIComponent(upi.amount) : ''}&tn=${encodeURIComponent(upi.note || 'Payment')}&cu=INR`
  const qrValue = mode === 'upi' ? upiString : url
  const isReady = mode === 'link'
    ? url.trim().length > 0
    : upi.id.trim().length > 0 && upi.name.trim().length > 0

  const handleDownload = () => {
    const canvas = document.getElementById('qr-canvas')?.querySelector('canvas')
    if (!canvas) {
      toast.error('Nothing to download yet')
      return
    }

    const link = document.createElement('a')
    link.download = `qr-${mode}-${Date.now()}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
    trackInsight('tool_action', `qr-download-${mode}`, `QR download (${mode})`)
    toast.success('QR downloaded')
  }

  return (
    <div className="space-y-6">
      <div className="segmented-control">
        {[
          { id: 'link', label: 'Link / Text' },
          { id: 'upi', label: 'UPI Payment' },
        ].map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setMode(id)}
            onMouseDown={() => trackInsight('tool_action', `qr-mode-${id}`, `QR mode ${label}`)}
            className={`segment ${mode === id ? 'segment-active' : ''}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          {mode === 'link' ? (
            <div>
              <label className="field-label">URL or Text</label>
              <input
                type="text"
                placeholder="https://example.com or any text..."
                value={url}
                onChange={e => setUrl(e.target.value)}
                className="input-field"
              />
            </div>
          ) : (
            <>
              <div>
                <label className="field-label">UPI ID *</label>
                <input
                  type="text"
                  placeholder="yourname@upi"
                  value={upi.id}
                  onChange={e => setUpi({ ...upi, id: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="field-label">Payee Name *</label>
                <input
                  type="text"
                  placeholder="Ambuj Tripathi"
                  value={upi.name}
                  onChange={e => setUpi({ ...upi, name: e.target.value })}
                  className="input-field"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="field-label">Amount optional</label>
                  <input
                    type="number"
                    placeholder="0.00"
                    value={upi.amount}
                    onChange={e => setUpi({ ...upi, amount: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="field-label">Note optional</label>
                  <input
                    type="text"
                    placeholder="Payment note"
                    value={upi.note}
                    onChange={e => setUpi({ ...upi, note: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>
              {isReady && (
                <div className="output-box">
                  {upiString}
                </div>
              )}
            </>
          )}

          <div className="pt-4 space-y-3" style={{ borderTop: '1px solid var(--border)' }}>
            <p className="field-label">Customize</p>
            <div className="flex flex-wrap gap-4">
              <label className="color-picker">
                <span>QR color</span>
                <input type="color" value={fgColor} onChange={e => setFgColor(e.target.value)} />
              </label>
              <label className="color-picker">
                <span>Background</span>
                <input type="color" value={bgColor} onChange={e => setBgColor(e.target.value)} />
              </label>
            </div>
            <label className="flex items-center gap-3 text-sm font-body" style={{ color: 'var(--text-secondary)' }}>
              <span className="shrink-0">Size: {size}px</span>
              <input
                type="range"
                min="160"
                max="360"
                step="20"
                value={size}
                onChange={e => setSize(Number(e.target.value))}
                className="flex-1 accent-brand-orange"
              />
            </label>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 min-w-0">
          <div
            id="qr-canvas"
            className="qr-preview"
            style={{ background: bgColor, width: `min(${size + 32}px, 100%)`, minHeight: size + 32 }}
          >
            {isReady ? (
              <QRCodeCanvas
                value={qrValue}
                size={Math.min(size, 300)}
                fgColor={fgColor}
                bgColor={bgColor}
                level="M"
                includeMargin={false}
              />
            ) : (
              <div className="text-sm font-body text-center px-6" style={{ color: 'var(--text-muted)' }}>
                Fill in the fields to generate your QR code.
              </div>
            )}
          </div>

          {isReady && (
            <button onClick={handleDownload} className="btn-primary w-full justify-center">
              Download PNG
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
