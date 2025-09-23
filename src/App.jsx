import './App.css'
import AvailablePlayer from './assets/componentes/AvailablePlayers/AvailablePlayer'

import SelectedPlayer from './assets/componentes/SelectedPlayers/SelectedPlayer'
import navImg from "./assets/logo.png"
import coinImg from "./assets/coin.png"
import { Suspense } from 'react'

const fetchPlayer = async () =>{
  const res = await fetch("/player.json")
  return res.json()
}


// http://localhost:5173/

function App() {

  const playersPromise = fetchPlayer()
  

  return (
    <>
      <div className="navbar bg-base-100 max-w-[1200px] mx-auto">
          <div className="flex-1">
            <a className="">
              <img src={navImg} alt="" className='w-15 h-15' />
            </a>
          </div>
          <div className="flex items-center">
            <p className='mr-2'>600</p>
            <p className='mr-2'>Coin</p>
            <img src={coinImg} alt="" className='w-8 h-8 '/>
          </div>
      </div>

      <Suspense fallback={<span className="loading loading-dots loading-xl"></span>}>
        <AvailablePlayer playersPromise={playersPromise}></AvailablePlayer>
      </Suspense>
      {/* <SelectedPlayer></SelectedPlayer> */}
    </>
  )
}

export default App
