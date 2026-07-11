import TopBar from './TopBar.jsx'
import Hero from './Hero.jsx'
import Inventory from './Inventory.jsx'
import QuickPicks from './QuickPicks.jsx'
import WasteCard from './WasteCard.jsx'

export default function Dashboard({ onScan }) {
  return (
    <main className="main">
      <TopBar />
      <Hero onScan={onScan} />
      <Inventory />
      <QuickPicks />
      <WasteCard />
    </main>
  )
}
