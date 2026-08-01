import { useState } from 'react'
import { ChatContainer } from './components/ChatContainer'
import { SplashScreen } from './components/SplashScreen'
import './index.css'

function App() {
  const [showSplash, setShowSplash] = useState(true)

  return (
    <>
      {showSplash ? (
        <SplashScreen onFinish={() => setShowSplash(false)} />
      ) : (
        <ChatContainer />
      )}
    </>
  )
}

export default App