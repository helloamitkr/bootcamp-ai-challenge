import { useEffect, useState } from 'react'
import {
  BellIcon,
  GearIcon,
  CameraIcon,
  SpeakerIcon,
  PauseIcon,
  PlayIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  BulbIcon,
} from './Icons.jsx'
import { cookSteps } from '../data.js'

const RING_RADIUS = 66
const RING_LENGTH = 2 * Math.PI * RING_RADIUS

function formatTime(seconds) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

export default function CookMode({ recipe, onExit }) {
  const [stepIndex, setStepIndex] = useState(0)
  const step = cookSteps[stepIndex]
  const totalSeconds = step.minutes * 60

  const [secondsLeft, setSecondsLeft] = useState(totalSeconds)
  const [running, setRunning] = useState(true)

  useEffect(() => {
    setSecondsLeft(cookSteps[stepIndex].minutes * 60)
    setRunning(true)
  }, [stepIndex])

  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [running])

  const elapsedFraction = 1 - secondsLeft / totalSeconds
  const progress = Math.round(((stepIndex + 1) / cookSteps.length) * 100)

  const goTo = (index) => {
    if (index >= 0 && index < cookSteps.length) setStepIndex(index)
  }

  return (
    <div className="cook-mode">
      <nav className="cook-nav">
        <span className="cook-brand">FridgeSnap</span>
        <div className="cook-nav-links">
          <button onClick={() => onExit('Recipe Book')}>Recipes</button>
          <button onClick={() => onExit('Dashboard')}>Inventory</button>
          <button onClick={() => onExit('Dashboard')}>Freshness</button>
          <button className="active">Cook Now</button>
        </div>
        <div className="cook-nav-actions">
          <button className="icon-btn">
            <BellIcon />
          </button>
          <button className="icon-btn">
            <GearIcon />
          </button>
          <div className="avatar">👨‍🍳</div>
        </div>
      </nav>

      <div className="cook-body">
        <section className="cook-timer-panel">
          <span className="step-chip">
            Step {stepIndex + 1} of {cookSteps.length}
          </span>
          <h1>{recipe?.title || 'Summer Zucchini Pasta'}</h1>

          <div className="timer-wrap">
            <svg className="timer-ring" viewBox="0 0 160 160">
              <circle className="ring-track" cx="80" cy="80" r={RING_RADIUS} />
              <circle
                className="ring-fill"
                cx="80"
                cy="80"
                r={RING_RADIUS}
                strokeDasharray={RING_LENGTH}
                strokeDashoffset={RING_LENGTH * elapsedFraction}
              />
            </svg>
            <div className="timer-face">
              <div className="timer-time">{formatTime(secondsLeft)}</div>
              <div className="timer-label">Minutes Left</div>
            </div>
            <button
              className="timer-toggle"
              onClick={() => setRunning((r) => !r)}
              aria-label={running ? 'Pause timer' : 'Resume timer'}
            >
              {running ? <PauseIcon /> : <PlayIcon />}
            </button>
          </div>

          <div className="phase-row">
            <span>{step.phase}</span>
            <span>{progress}% Total Progress</span>
          </div>
          <span className="meter phase-meter">
            <span className="meter-fill" style={{ width: `${progress}%`, background: 'var(--green-deep)' }} />
          </span>

          <div className="step-note">{step.note}</div>
        </section>

        <section className="cook-step-panel">
          <div className="step-img">
            <img src={step.image} alt={step.title} />
          </div>

          <div className="step-head">
            <span className="step-num">{stepIndex + 1}</span>
            <h2>{step.title}</h2>
          </div>
          <p className="step-body">{step.body}</p>

          <div className="chefs-tip">
            <div className="tip-label">
              <BulbIcon /> Chef's Tip
            </div>
            <p>"{step.tip}"</p>
          </div>

          <div className="step-controls">
            <button
              className="step-prev"
              onClick={() => goTo(stepIndex - 1)}
              disabled={stepIndex === 0}
            >
              <ArrowLeftIcon /> Previous Step
            </button>
            <div className="step-tools">
              <button className="icon-btn tool">
                <SpeakerIcon />
              </button>
              <button className="icon-btn tool">
                <CameraIcon />
              </button>
            </div>
            <button
              className="step-next"
              onClick={() =>
                stepIndex === cookSteps.length - 1
                  ? onExit('Recipe Book')
                  : goTo(stepIndex + 1)
              }
            >
              {stepIndex === cookSteps.length - 1 ? 'Finish' : 'Next Step'} <ArrowRightIcon />
            </button>
          </div>
        </section>
      </div>

      <button className="fab">
        <CameraIcon /> Snap Progress
      </button>
    </div>
  )
}
