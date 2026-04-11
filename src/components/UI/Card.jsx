import { useState } from 'react';
import { FaUser, FaFlag } from 'react-icons/fa';
import { toast } from 'react-toastify';

function Card({ player, setCoin, coin, setSelectedPlayers, selectedPlayers }) {
  const isSelected = selectedPlayers.find(p => p.id === player.id);

  const handleChosePlayer = () => {
    if (isSelected) {
      toast.error('Player already selected');
      return;
    }

    if (selectedPlayers.length >= 6) {
      toast.error('Maximum 6 players can be selected');
      return;
    }

    if (coin < player.price) {
      toast.error("You don't have enough coins");
      return;
    }

    toast.success(`${player.name} is selected`);
    setCoin(coin - player.price);
    setSelectedPlayers([...selectedPlayers, player]);
  };

  return (
    <div className="card bg-base-100 shadow-sm border border-red-500 ">
      <figure>
        <img src={player.playerImg} alt="player image" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          <FaUser></FaUser>
          {player.name}
        </h2>
        <div className="flex justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <FaFlag></FaFlag>
            <p>{player.country}</p>
          </div>
          <button className="btn btn-ghost">{player.type}</button>
        </div>
        <div className="divider m-0"></div>

        <h2 className="font-bold">Rating</h2>

        <div className="flex justify-between font-bold gap-4">
          <p>{player.battingStyle}</p>
          <p className="text-right">{player.bowlingStyle}</p>
        </div>

        <div className="card-actions justify-between items-center">
          <p className="font-semibold">Price: ${player.price}</p>
          <button
            onClick={handleChosePlayer}
            disabled={isSelected}
            className="btn btn-ghost"
          >
            {isSelected ? 'Selected' : 'Chose Player'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Card;
