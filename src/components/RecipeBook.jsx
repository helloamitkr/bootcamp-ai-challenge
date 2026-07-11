import { useState } from 'react'
import { ClockIcon, UtensilsIcon, FilterIcon, CameraIcon } from './Icons.jsx'
import { tenMinRecipes, quickStats } from '../data.js'

export default function RecipeBook({ onNavigate, onCook }) {
  const [filter, setFilter] = useState('Fast & Fresh')

  const recipes =
    filter === 'Vegetarian' ? tenMinRecipes.filter((r) => r.veg) : tenMinRecipes

  return (
    <main className="main recipe-book">
      <header className="book-head">
        <div>
          <h1 className="book-title">Fast & Fresh Discoveries</h1>
          <p className="subtitle">
            We found 12 recipes ready in under 15 minutes based on your inventory.
          </p>
        </div>
        <div className="book-controls">
          <div className="pill-toggle">
            {['Fast & Fresh', 'Vegetarian'].map((option) => (
              <button
                key={option}
                className={`pill ${filter === option ? 'active' : ''}`}
                onClick={() => setFilter(option)}
              >
                {option}
              </button>
            ))}
          </div>
          <button className="icon-btn small">
            <FilterIcon />
          </button>
        </div>
      </header>

      <div className="book-grid">
        {recipes.map((recipe) => (
          <article key={recipe.id} className="book-card">
            <div className="book-img">
              <img src={recipe.image} alt={recipe.title} loading="lazy" />
              <span className="time-badge orange">
                <ClockIcon /> {recipe.time}
              </span>
            </div>
            <div className="book-body">
              <div className="book-card-head">
                <h3>{recipe.title}</h3>
                <span className="matched-chip">
                  {recipe.matched}
                  <small>matched</small>
                </span>
              </div>
              <div className="book-tags">
                {recipe.tags.map((tag) => (
                  <span key={tag} className="soft-tag">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="freshness">
                <div className="freshness-row">
                  <span>Ingredient Freshness</span>
                  <b style={{ color: recipe.freshColor }}>{recipe.freshness}%</b>
                </div>
                <span className="meter">
                  <span
                    className="meter-fill"
                    style={{ width: `${recipe.freshness}%`, background: recipe.freshColor }}
                  />
                </span>
              </div>
              <button className="cook-btn" onClick={() => onCook(recipe)}>
                Cook Now <UtensilsIcon />
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="book-footer">
        <div className="freshness-banner">
          <div className="banner-leaf" />
          <h3>Maximize Your Freshness</h3>
          <p>
            Your spinach is reaching its peak. Use it in the next 24 hours to get
            the most nutrients and flavor. Try our featured Omelet!
          </p>
          <button className="banner-btn">View Spinach Recipes</button>
        </div>

        <div className="stats-card">
          <h4>Quick Stats</h4>
          {quickStats.map((stat) => (
            <div key={stat.label} className="stat-row">
              <span>{stat.label}</span>
              <b>{stat.value}</b>
            </div>
          ))}
        </div>
      </div>

      <button className="fab" onClick={() => onNavigate('Quick Scan')}>
        <CameraIcon /> Scan More
      </button>
    </main>
  )
}
