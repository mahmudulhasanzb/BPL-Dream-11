import React from 'react';
import bannerImg from '../../../assets/banner-main.png';
import { toast } from 'react-toastify';

const Banner = ({ setCoin, coin }) => {
  const handleClaimCredit = () => {
    setCoin(coin + 600000);
    toast.success('Credit added to your account');
  };
  return (
    <div className="container mx-auto p-10 rounded-2xl bg-linear-to-r from-blue-500/40 via-black/40 to-purple-500/40 mt-10 mb-10">
      <div className="items-center space-y-3 flex flex-col justify-center text-center">
        <img src={bannerImg} alt="" />
        <h2 className="text-4xl font-bold">
          Assemble You Ultimate Dream 11 Cricket Team
        </h2>
        <p>Beyond Boundaries Beyond Limits</p>
        <div className="border-2 border-yellow-400 rounded-xl p-0.5">
          <button
            onClick={handleClaimCredit}
            className="btn bg-yellow-400 rounded-xl text-black font-bold"
          >
            Claim Free Credit
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;