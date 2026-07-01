import { useGame } from './engine/GameProvider.jsx'
import IntroScreen from './components/screens/IntroScreen.jsx'
import EndingScreen from './components/screens/EndingScreen.jsx'
import WorldStage from './components/world/WorldStage.jsx'

export default function App() {
  const { state } = useGame()

  return (
    <div className="h-full">
      {state.screen === 'intro' && <IntroScreen />}
      {state.screen === 'playing' && <WorldStage />}
      {state.screen === 'ending' && <EndingScreen />}
    </div>
  )
}
