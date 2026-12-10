import { useEffect, useState } from 'react'
import { Nav } from './components/Nav'
import { useRoute } from './router'
import { ActivitiesScreen } from './screens/ActivitiesScreen'
import { ActivityScreen } from './screens/ActivityScreen'
import { CatalogScreen } from './screens/CatalogScreen'
import { Home } from './screens/Home'
import { MoodScreen } from './screens/MoodScreen'
import { StrainScreen } from './screens/StrainScreen'

function AgeGate({ onOk }: { onOk: () => void }) {
  return (
    <div className="gate">
      <div className="gate-box">
        <h1>18+ only</h1>
        <p>This menu is for adults visiting a licensed coffeeshop. Are you 18 or older?</p>
        <button onClick={onOk}>Yes, I'm 18+</button>
      </div>
    </div>
  )
}

export default function App() {
  const route = useRoute()
  const [ok, setOk] = useState(() => localStorage.getItem('age-ok') === '1')
  useEffect(() => {
    if (ok) localStorage.setItem('age-ok', '1')
  }, [ok])

  let screen
  switch (route.name) {
    case 'mood': screen = <MoodScreen key={route.id} id={route.id} />; break
    case 'strain': screen = <StrainScreen key={route.id} id={route.id} />; break
    case 'activities': screen = <ActivitiesScreen />; break
    case 'activity': screen = <ActivityScreen key={route.id} id={route.id} />; break
    case 'catalog': screen = <CatalogScreen />; break
    default: screen = <Home />
  }

  return (
    <div className="app">
      {!ok && <AgeGate onOk={() => setOk(true)} />}
      <main>{screen}</main>
      <footer className="disclaimer">
        Example data: strain ratings and notes are placeholders, not advice. Start low, go slow. 18+.
      </footer>
      <Nav route={route} />
    </div>
  )
}
