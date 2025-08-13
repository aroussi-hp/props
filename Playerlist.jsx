import React from 'react'
import players from './Players'
import Playerscard from './Playerscard'


const Playerlist = () => {
    console.log(players)
  return (
    <div id='cat'>
        {players.map (player=><Playerscard player={player}/>)} 
    </div>
  )
}

export default Playerlist