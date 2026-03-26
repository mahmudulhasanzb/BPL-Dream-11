import React from 'react';
import dollarImg from '../../../assets/dollar1.png';

function Navbar({ coin }) {
  return (
    <div className="navbar bg-base-100 shadow-sm container mx-auto border-b-2 border-gray-200">
      <div className="flex-1">
        <a className="btn btn-ghost text-xl">BPL Dream 11</a>
      </div>
      <div className="flex-none">
        <button className=" flex justify-between items-center gap-2 font-bold">
          {coin} Coins
          <img src={dollarImg} />
        </button>
      </div>
    </div>
  );
}

export default Navbar;