import Card from '../../../UI/Card';

function AvailablePlayers({
  players,
  setCoin,
  coin,
  setSelectedPlayers,
  selectedPlayers,
}) {
  return (
    <div className="container mx-auto mt-10 mb-10 grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-4">
      {players.map(player => {
        return (
          <Card
            key={player.id}
            player={player}
            setCoin={setCoin}
            coin={coin}
            selectedPlayers={selectedPlayers}
            setSelectedPlayers={setSelectedPlayers}
          ></Card>
        );
      })}
    </div>
  );
}

export default AvailablePlayers;
