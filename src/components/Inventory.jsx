import { FilterIcon } from './Icons.jsx'
import { inventory } from '../data.js'

export default function Inventory() {
  return (
    <section className="section">
      <div className="section-head">
        <div>
          <h3>Fridge Inventory</h3>
          <p className="section-sub">All items currently detected in your kitchen.</p>
        </div>
        <button className="text-link">
          <FilterIcon /> Filter & Sort
        </button>
      </div>

      <div className="inventory-grid">
        {inventory.map((item) => (
          <div key={item.id} className="inventory-card">
            <div className="inventory-icon">{item.emoji}</div>
            <div className="inventory-name">{item.name}</div>
            <div className="inventory-qty">{item.qty}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
