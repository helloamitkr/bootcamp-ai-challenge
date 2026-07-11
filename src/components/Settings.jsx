import { useState } from 'react'
import { getSettings, saveSettings, testConnection, GEMINI_MODELS } from '../lib/gemini.js'

export default function Settings() {
  const [settings, setSettings] = useState(getSettings)
  const [showKey, setShowKey] = useState(false)
  const [status, setStatus] = useState(null) // {type: 'ok'|'error', text}
  const [testing, setTesting] = useState(false)

  const update = (field, value) => {
    setSettings((s) => ({ ...s, [field]: value }))
    setStatus(null)
  }

  const handleSave = () => {
    saveSettings(settings)
    setStatus({ type: 'ok', text: 'Settings saved. Quick Scan will now use this key.' })
  }

  const handleTest = async () => {
    saveSettings(settings)
    setTesting(true)
    setStatus(null)
    try {
      const name = await testConnection()
      setStatus({ type: 'ok', text: `Connected! Model available: ${name}` })
    } catch (err) {
      setStatus({ type: 'error', text: err.message })
    } finally {
      setTesting(false)
    }
  }

  return (
    <main className="main">
      <h1 className="settings-title">Settings</h1>
      <p className="subtitle">Configure the AI that powers your fridge scans.</p>

      <div className="settings-card">
        <h3>Gemini API</h3>
        <p className="settings-hint">
          Scans are analyzed with Google Gemini. Get a free API key at{' '}
          <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer">
            aistudio.google.com/apikey
          </a>
          . The key is stored only in this browser (localStorage).
        </p>

        <label className="field">
          <span>API Key</span>
          <div className="key-row">
            <input
              type={showKey ? 'text' : 'password'}
              value={settings.apiKey}
              onChange={(e) => update('apiKey', e.target.value.trim())}
              placeholder="AIza..."
              autoComplete="off"
            />
            <button className="outline-btn small-btn" onClick={() => setShowKey((v) => !v)}>
              {showKey ? 'Hide' : 'Show'}
            </button>
          </div>
        </label>

        <label className="field">
          <span>Model</span>
          <select value={settings.model} onChange={(e) => update('model', e.target.value)}>
            {GEMINI_MODELS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        </label>

        <div className="settings-actions">
          <button className="save-btn" onClick={handleSave}>
            Save Settings
          </button>
          <button className="outline-btn" onClick={handleTest} disabled={testing}>
            {testing ? 'Testing...' : 'Test Connection'}
          </button>
        </div>

        {status && (
          <div className={`status-banner ${status.type}`}>{status.text}</div>
        )}
      </div>
    </main>
  )
}
