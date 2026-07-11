import {
  FridgeIcon,
  DashboardIcon,
  ScanIcon,
  BookIcon,
  GearIcon,
  CameraIcon,
  HelpIcon,
} from './Icons.jsx'

const navItems = [
  { label: 'Dashboard', icon: DashboardIcon },
  { label: 'Quick Scan', icon: ScanIcon },
  { label: 'Recipe Book', icon: BookIcon },
  { label: 'Settings', icon: GearIcon },
]

export default function Sidebar({ active, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-logo">
          <FridgeIcon width="22" height="22" />
        </div>
        <div>
          <div className="brand-name">FridgeSnap</div>
          <div className="brand-sub">Culinary Assistant</div>
        </div>
      </div>

      <nav className="nav">
        {navItems.map(({ label, icon: Icon }) => (
          <button
            key={label}
            className={`nav-item ${active === label ? 'active' : ''}`}
            onClick={() => onNavigate(label)}
          >
            <Icon />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button
          className={`scan-btn ${active === 'Quick Scan' ? 'scanning' : ''}`}
          onClick={() => onNavigate('Quick Scan')}
        >
          <CameraIcon />
          Start Scanning
        </button>
        <button className="help-link">
          <HelpIcon />
          Help
        </button>
      </div>
    </aside>
  )
}
