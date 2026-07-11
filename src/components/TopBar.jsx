import { SearchIcon, BellIcon } from './Icons.jsx'

export default function TopBar() {
  return (
    <header className="topbar">
      <div>
        <h1>Welcome back, Chef!</h1>
        <p className="subtitle">
          Your fridge is looking fresh. 4 items need attention today.
        </p>
      </div>
      <div className="topbar-actions">
        <div className="search-box">
          <SearchIcon />
          <input type="text" placeholder="Search your fridge..." />
        </div>
        <button className="icon-btn">
          <BellIcon />
        </button>
        <div className="avatar">👨‍🍳</div>
      </div>
    </header>
  )
}
