import React from 'react';
import SelectedCard from '../../../UI/SelectedCard';

const SelectedPlayers = ({
  selectedPlayers,
  setSelectedPlayers,
  setCoin,
  coin,
}) => {
  const handleDeletSelectedPlayer = player => {
    const filteredPlayers = selectedPlayers.filter(p => p.name !== player.name);
    setSelectedPlayers(filteredPlayers);
    setCoin(coin + player.price);
  };
  return <SelectedCard selectedPlayers={selectedPlayers} handleDeletSelectedPlayer={handleDeletSelectedPlayer}></SelectedCard>;
};

export default SelectedPlayers;
