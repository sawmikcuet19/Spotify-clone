import React, { useContext } from 'react'
import { Toaster } from 'react-hot-toast'
import Display from './components/Display'
import AuthWrapper from './components/AuthWrapper'
import Sidebar from './components/Sidebar'
import Player from './components/Player'
import { PlayerContext } from './context/PlayerContext'

const App = () => {
  const { audioRef, track } = useContext(PlayerContext);
  return (
    <>
      <Toaster />
      <AuthWrapper>
        <div className="h-screen bg-black">
          <div className="h-[90%] flex">
            <Sidebar />
            <Display />
          </div>
          {/*player component*/}
          <Player />
          <audio
            ref={audioRef}
            src={track?.file || null}
            preload="auto"
          />
        </div>
      </AuthWrapper>
    </>
  )
}

export default App