import { useEffect, useRef, useState } from 'react'
import {
  CameraIcon,
  CheckIcon,
  UploadIcon,
  FlashIcon,
  UtensilsIcon,
  SparkleIcon,
} from './Icons.jsx'
import { scanImage, scanBoxes, detectedItems } from '../data.js'
import { analyzeFridgeImage, getSettings } from '../lib/gemini.js'

export default function QuickScan({ onNavigate, initialAction, onActionConsumed }) {
  const [image, setImage] = useState(null) // dataURL of uploaded/captured photo
  const [items, setItems] = useState(detectedItems)
  const [boxes, setBoxes] = useState(scanBoxes)
  const [quality, setQuality] = useState('Optimal')
  const [summary, setSummary] = useState('')
  const [status, setStatus] = useState('demo') // demo | camera | analyzing | done | error
  const [error, setError] = useState('')

  const fileInputRef = useRef(null)
  const videoRef = useRef(null)
  const streamRef = useRef(null)

  const hasKey = Boolean(getSettings().apiKey)
  const cameraOn = status === 'camera'

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
  }

  useEffect(() => stopCamera, [])

  // Attach the stream once the <video> element is actually rendered
  useEffect(() => {
    if (
      cameraOn &&
      videoRef.current &&
      streamRef.current &&
      videoRef.current.srcObject !== streamRef.current
    ) {
      videoRef.current.srcObject = streamRef.current
    }
  })

  // Handle "Open Camera" / "Upload Photo" clicked on the Dashboard hero
  useEffect(() => {
    if (!initialAction) return
    onActionConsumed?.()
    if (initialAction === 'camera') startCamera()
    else if (initialAction === 'upload') fileInputRef.current?.click()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialAction])

  const analyze = async (dataUrl) => {
    setImage(dataUrl)
    setStatus('analyzing')
    setError('')
    setBoxes([])
    try {
      const result = await analyzeFridgeImage(dataUrl)
      setItems(result.items)
      setBoxes(result.items.filter((i) => i.box).map((i) => ({ id: i.id, label: i.name, ...i.box })))
      setQuality(result.quality)
      setSummary(result.summary)
      setStatus('done')
    } catch (err) {
      setError(err.message)
      setStatus('error')
    }
  }

  const handleFile = (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    stopCamera()
    const reader = new FileReader()
    reader.onload = () => analyze(reader.result)
    reader.readAsDataURL(file)
  }

  const startCamera = async () => {
    setError('')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 } },
      })
      streamRef.current = stream
      setStatus('camera') // the effect above attaches the stream after render
    } catch (err) {
      setError(`Camera unavailable: ${err.message}`)
      setStatus('error')
    }
  }

  const capture = () => {
    const video = videoRef.current
    if (!video || !video.videoWidth) return
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    canvas.getContext('2d').drawImage(video, 0, 0)
    const dataUrl = canvas.toDataURL('image/jpeg', 0.85)
    stopCamera()
    analyze(dataUrl)
  }

  const handleShutter = () => {
    if (status === 'analyzing') return
    if (cameraOn) capture()
    else startCamera()
  }

  const pillText =
    status === 'analyzing' ? 'Analyzing…'
    : cameraOn ? 'Live Camera'
    : status === 'done' ? 'Scan Complete'
    : 'Live Scanning'

  return (
    <div className="scan-page">
      <div className="scan-viewport">
        {cameraOn ? (
          <video ref={videoRef} className="scan-img" autoPlay playsInline muted />
        ) : (
          <img src={image || scanImage} alt="Inside of your fridge" className="scan-img" />
        )}

        <span className="live-pill">
          <span className={`live-dot ${status === 'analyzing' ? 'fast' : ''}`} /> {pillText}
        </span>

        <div className="zone-card">
          <div className="zone-label">Storage Zone</div>
          <div className="zone-name">Main Compartment</div>
        </div>

        {!cameraOn &&
          status !== 'analyzing' &&
          boxes.map((box) => (
            <div
              key={box.id}
              className="bbox"
              style={{ left: box.left, top: box.top, width: box.width, height: box.height }}
            >
              <span className="bbox-label">
                <CheckIcon width="10" height="10" /> {box.label}
              </span>
            </div>
          ))}

        {status === 'analyzing' && <div className="scan-sweep" />}

        <div className="scan-controls">
          <button
            className="ctrl-btn"
            title="Upload a photo"
            onClick={() => fileInputRef.current?.click()}
            disabled={status === 'analyzing'}
          >
            <UploadIcon />
          </button>
          <button
            className="ctrl-btn big"
            title={cameraOn ? 'Take photo' : 'Open camera'}
            onClick={handleShutter}
            disabled={status === 'analyzing'}
          >
            <CameraIcon width="22" height="22" />
          </button>
          <button
            className="ctrl-btn"
            title="Close camera"
            onClick={() => {
              stopCamera()
              setStatus(image ? 'done' : 'demo')
            }}
            disabled={!cameraOn}
          >
            <FlashIcon />
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          hidden
          onChange={handleFile}
        />
      </div>

      <aside className="detected-panel">
        <h2>Detected Ingredients</h2>
        <p className="detected-sub">
          {status === 'analyzing'
            ? 'Gemini is analyzing your photo…'
            : status === 'done'
              ? summary || `${items.length} items found in your fridge`
              : `${items.length} items found in your fridge`}
        </p>

        {!hasKey && (
          <div className="status-banner warn">
            No Gemini API key set — scans won't work yet.{' '}
            <button className="link-btn" onClick={() => onNavigate('Settings')}>
              Add it in Settings →
            </button>
          </div>
        )}

        {status === 'error' && <div className="status-banner error">{error}</div>}

        <div className="detected-list">
          {status === 'analyzing' && (
            <div className="analyzing-note">🔍 Detecting ingredients…</div>
          )}
          {status !== 'analyzing' && items.length === 0 && (
            <div className="analyzing-note">No food detected. Try another photo.</div>
          )}
          {status !== 'analyzing' &&
            items.map((item) => (
              <div key={item.id} className="detect-item">
                <div className="detect-thumb">{item.emoji}</div>
                <div className="detect-info">
                  <div className="detect-name">{item.name}</div>
                  <div className="detect-meta">
                    <span className="detect-tag">{item.tag}</span>
                    <span className="meter">
                      <span
                        className="meter-fill"
                        style={{ width: `${item.level}%`, background: item.color }}
                      />
                    </span>
                    <span className="detect-value" style={{ color: item.color }}>
                      {item.value}
                    </span>
                  </div>
                </div>
                <span className="detect-check">
                  <CheckIcon />
                </span>
              </div>
            ))}
        </div>

        <div className="quality-card">
          <div className="quality-icon">
            <SparkleIcon width="16" height="16" />
          </div>
          <div>
            <div className="quality-title">Fridge Quality: {quality}</div>
            <div className="quality-sub">3.5°C — 42% Humidity</div>
          </div>
        </div>

        <button className="find-recipes-btn" onClick={() => onNavigate('Recipe Book')}>
          Find 10-Min Recipes <UtensilsIcon />
        </button>
        <button
          className="outline-btn"
          onClick={() => fileInputRef.current?.click()}
          disabled={status === 'analyzing'}
        >
          {status === 'analyzing' ? 'Analyzing…' : 'Scan Additional Shelf'}
        </button>
      </aside>
    </div>
  )
}
