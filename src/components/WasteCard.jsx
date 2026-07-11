import { PiggyIcon } from './Icons.jsx'

export default function WasteCard() {
  return (
    <div className="waste-card">
      <div className="waste-icon">
        <PiggyIcon />
      </div>
      <div>
        <div className="waste-label">Waste Saved</div>
        <div className="waste-amount">$42.50</div>
        <div className="waste-sub">This month vs last month</div>
      </div>
    </div>
  )
}
