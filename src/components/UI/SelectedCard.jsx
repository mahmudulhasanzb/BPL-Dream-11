import React from 'react'
import { MdDelete } from 'react-icons/md';
import { FaUser } from 'react-icons/fa';

const SelectedCard = ({ selectedPlayers, handleDeletSelectedPlayer }) => {
  return (
    <div>
      {selectedPlayers.length === 0 ? (
        <div className="flex justify-center items-center h-screen">
          <p className="text-center text-xl font-bold text-red-500">
            No players selected
          </p>
        </div>
      ) : (
        selectedPlayers.map((player, index) => {
          return (
            <div
              key={index}
              className="flex justify-between items-center gap-4 p-10 rounded-2xl border border-red-500 mt-4 mb-4"
            >
              <div className="flex items-center gap-4">
                <img
                  className="max-w-20 h-[75px] rounded-md"
                  src="https://i.ibb.co.com/hJJjjBx/oto.png"
                />
                <div>
                  <h2 className="font-bold text-xl flex items-center gap-2">
                    <FaUser />
                    {player.name}
                  </h2>
                  <p>{player.type}</p>
                  <p>{player.country}</p>
                </div>
              </div>
              <div>
                <button
                  onClick={() => handleDeletSelectedPlayer(player)}
                  className="btn btn-ghost"
                >
                  <MdDelete />
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default SelectedCard