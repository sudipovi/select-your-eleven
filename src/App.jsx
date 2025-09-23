import "./App.css";
import AvailablePlayer from "./assets/componentes/AvailablePlayers/AvailablePlayer";

import SelectedPlayer from "./assets/componentes/SelectedPlayers/SelectedPlayer";
import navImg from "./assets/logo.png";
import coinImg from "./assets/coin.png";
import { Suspense, useState } from "react";

const fetchPlayer = async () => {
  const res = await fetch("/player.json");
  return res.json();
};

// http://localhost:5173/

function App() {
  const playersPromise = fetchPlayer();
  const [toggle, setToggle] = useState(true);

  return (
    <>
      <div className="navbar bg-base-100 max-w-[1200px] mx-auto">
        <div className="flex-1">
          <a className="">
            <img src={navImg} alt="" className="w-15 h-15" />
          </a>
        </div>
        <div className="flex items-center">
          <p className="mr-2">600</p>
          <p className="mr-2">Coin</p>
          <img src={coinImg} alt="" className="w-8 h-8 " />
        </div>
      </div>

      {/* Available & Selected */}
      <div className="max-w-[1200px] mx-auto flex justify-between my-5">
        <div>
          <h1 className="font-bold text-xl">Available Players</h1>
        </div>
        <div>
          <button
            onClick={() => setToggle(true)}
            className={`font-bold w-30 btn py-3 px-4 border-1 border-gray-400 rounded-md mr-2 ${
              toggle === true ? "bg-[#E7FE29] " : ""
            }`}
          >
            Available
          </button>
          <button
            onClick={() => setToggle(false)}
            className={`font-bold w-30 btn py-3 px-4 border-1 border-gray-400 rounded-md ${
              toggle === false ? "bg-[#E7FE29] " : ""
            }`}
          >
            Selected
          </button>
        </div>
      </div>

      {toggle === true ? (
        <Suspense
          fallback={<span className="loading loading-dots loading-xl"></span>}
        >
          <AvailablePlayer playersPromise={playersPromise}></AvailablePlayer>
        </Suspense>
      ) : (
        <SelectedPlayer></SelectedPlayer>
      )}
    </>
  );
}

export default App;
