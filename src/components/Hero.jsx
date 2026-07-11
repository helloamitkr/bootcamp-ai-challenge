import { CameraIcon, UploadIcon, SparkleIcon } from './Icons.jsx'
import { heroImage } from '../data.js'

export default function Hero({ onScan }) {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(20, 28, 20, 0.78) 0%, rgba(20, 28, 20, 0.35) 60%, rgba(20, 28, 20, 0.15) 100%), url(${heroImage})`,
      }}
    >
      <span className="hero-badge">
        <SparkleIcon /> NEW: AI FRESHNESS DETECTION
      </span>
      <h2>Scan Your Fridge</h2>
      <p>
        Instantly catalog your groceries and get personalized recipe
        recommendations based on what's actually in your kitchen.
      </p>
      <div className="hero-actions">
        <button className="btn-primary" onClick={() => onScan('camera')}>
          <CameraIcon /> Open Camera
        </button>
        <button className="btn-ghost" onClick={() => onScan('upload')}>
          <UploadIcon /> Upload Photo
        </button>
      </div>
    </section>
  )
}
