import { use, useState } from 'react';
import AvailablePlayers from './AvailablePlayers/AvailablePlayers';
import SelectedPlayers from './SelectedPlayers/SelectedPlayers';

const Players = ({ playersPromise, coin, setCoin }) => {
  const players = use(playersPromise);
  const [selectedType, setSelectedType] = useState('available');
  const [selectedPlayers, setSelectedPlayers] = useState([]);
  return (
    <div className="container mx-auto">
      <div className="flex justify-between items-center gap-4">
        {selectedType == 'available' ? (
          <h2 className="text-xl font-bold"> Available Players</h2>
        ) : (
          <h2 className="text-xl font-bold"> Selected Players({selectedPlayers.length}/{players.length})</h2>
        )}

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectedType('available')}
            className={`btn ${selectedType == 'available' ? 'bg-yellow-400 text-black' : ''}  btn-neutral rounded-r-none rounded-l-xl`}
          >
            Available
          </button>
          <button
            onClick={() => setSelectedType('selected')}
            className={`btn ${selectedType == 'selected' ? 'bg-yellow-400 text-black' : ''} btn-neutral rounded-l-none rounded-r-xl`}
          >
            Selected
          </button>
        </div>
      </div>

      {selectedType == 'available' ? (
        <AvailablePlayers
          players={players}
          setCoin={setCoin}
          coin={coin}
          setSelectedPlayers={setSelectedPlayers}
          selectedPlayers={selectedPlayers}
        ></AvailablePlayers>
      ) : (
        <SelectedPlayers selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers} setCoin={setCoin} coin={coin} ></SelectedPlayers>
      )}
    </div>
  );
};

export default Players;
