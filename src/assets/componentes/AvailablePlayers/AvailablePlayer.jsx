import React, {use} from 'react';

const AvailablePlayer = ({playersPromise}) => {

    const playerData = use(playersPromise)
    console.log(playerData)
    return (
    
        <div className='max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4'>

            {
                playerData.map(player=> <div className="card bg-base-100 w-96 shadow-sm">
                <figure className='p-4'>
                  <img
                    src={player.player_image}
                    alt="Shoes" 
                    className='w-full h-[300px] object-cover'/>
                </figure>
                <div className="card-body">
                  <h2 className="card-title">{player.player_name}</h2>
                  <div className='flex border-b-1 border-gray-400 pb-2'>
                    <p>{player.player_country}</p>
                    <button className='border-none bg-gray-100 text-black w-20 h-7 rounded-sm'>{player.player_role}</button>
                  </div>
                  <div className='flex justify-between font-bold items-center'>
                    <span>Rating</span>
                    <span>{player.rating}</span>
                  </div>
                  <div className='flex justify-between'>
                        <span className='font-bold'>{player.batting_style}</span>
                        <span className='font-bold'>{player.bowling_style}</span>
                  </div>
                  
                  <div className="card-actions justify-end items-center">
                    <p className='text-xl font-bold'>Price: ${player.price}</p>
                    <button className="btn border-none bg-gray-100 text-black">Choose Player</button>
                  </div>
                </div>
            </div>)
            }


            {/* <div className="card bg-base-100 w-96 shadow-sm">
                <figure className='p-4'>
                  <img
                    src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                    alt="Shoes" />
                </figure>
                <div className="card-body">
                  <h2 className="card-title">Sakib Al Hasan</h2>
                  <div className='flex border-b-1 border-gray-400 pb-2'>
                    <p>Bangladesh</p>
                    <button className='border-none bg-gray-100 text-black w-20 h-7 rounded-sm'>All Rounder</button>
                  </div>
                  <div className='flex justify-between font-bold items-center'>
                    <span>Rating</span>
                    <span>5</span>
                  </div>
                  <p className='font-bold'>Left-Hand-Bat</p>
                  <div className="card-actions justify-end items-center">
                    <p className='text-xl font-bold'>Price: $1500</p>
                    <button className="btn border-none bg-gray-100 text-black">Choose Player</button>
                  </div>
                </div>
            </div> */}
        </div>
    );
};

export default AvailablePlayer;