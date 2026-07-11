import { useRef } from 'react'
import { BookmarkIcon, ClockIcon, ChevronLeft, ChevronRight } from './Icons.jsx'
import { recipes } from '../data.js'

export default function QuickPicks() {
  const trackRef = useRef(null)

  const scroll = (dir) => {
    trackRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' })
  }

  return (
    <section className="section">
      <div className="section-head">
        <div>
          <h3>Quick Picks</h3>
          <p className="section-sub">
            Delicious meals ready in 10 minutes using current inventory.
          </p>
        </div>
        <div className="carousel-nav">
          <button className="icon-btn small" onClick={() => scroll(-1)}>
            <ChevronLeft />
          </button>
          <button className="icon-btn small" onClick={() => scroll(1)}>
            <ChevronRight />
          </button>
        </div>
      </div>

      <div className="recipe-track" ref={trackRef}>
        {recipes.map((recipe) => (
          <article key={recipe.id} className="recipe-card">
            <div className="recipe-img" style={{ background: recipe.fallback }}>
              <img src={recipe.image} alt={recipe.title} loading="lazy" />
              <span className="time-badge">
                <ClockIcon /> {recipe.time}
              </span>
            </div>
            <div className="recipe-body">
              <div className="recipe-tags">
                {recipe.tags.map((tag) => (
                  <span key={tag} className={`tag tag-${tag.toLowerCase().replace(/ /g, '-')}`}>
                    {tag}
                  </span>
                ))}
              </div>
              <div className="recipe-foot">
                <div>
                  <div className="recipe-title">{recipe.title}</div>
                  <div className="recipe-uses">{recipe.uses}</div>
                </div>
                <button className="icon-btn small">
                  <BookmarkIcon />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
