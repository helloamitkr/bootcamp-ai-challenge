import { useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Dashboard from './components/Dashboard.jsx'
import QuickScan from './components/QuickScan.jsx'
import RecipeBook from './components/RecipeBook.jsx'
import CookMode from './components/CookMode.jsx'
import Settings from './components/Settings.jsx'

export default function App() {
  const [page, setPage] = useState('Dashboard')
  const [cookingRecipe, setCookingRecipe] = useState(null)
  const [scanAction, setScanAction] = useState(null) // 'camera' | 'upload' | null

  const startScan = (action) => {
    setScanAction(action)
    setPage('Quick Scan')
  }

  if (cookingRecipe) {
    return (
      <CookMode
        recipe={cookingRecipe}
        onExit={(destination) => {
          setCookingRecipe(null)
          setPage(destination || 'Recipe Book')
        }}
      />
    )
  }

  const renderPage = () => {
    switch (page) {
      case 'Quick Scan':
        return (
          <QuickScan
            onNavigate={setPage}
            initialAction={scanAction}
            onActionConsumed={() => setScanAction(null)}
          />
        )
      case 'Recipe Book':
        return <RecipeBook onNavigate={setPage} onCook={setCookingRecipe} />
      case 'Settings':
        return <Settings />
      case 'Dashboard':
        return <Dashboard onScan={startScan} />
      default:
        return (
          <main className="main">
            <div className="placeholder">
              <h1>{page}</h1>
              <p className="subtitle">This page is coming soon.</p>
            </div>
          </main>
        )
    }
  }

  return (
    <div className="app">
      <Sidebar active={page} onNavigate={setPage} />
      {renderPage()}
    </div>
  )
}
