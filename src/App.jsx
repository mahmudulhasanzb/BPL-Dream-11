import { Suspense, useState, useMemo } from 'react';
import './App.css';
import Navbar from './components/homepage/Navbar/Navbar';
import Banner from './components/homepage/Banner/Banner';
import Players from './components/homepage/Players/Players';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// const fetchPlayers = async() => {
//   const res = await fetch('/data.json');
//   return await res.json();
// }

const fetchPlayers = async () => {
  const res = await fetch('data.json');
  return await res.json();
};

function App() {
  const playersPromise = useMemo(() => fetchPlayers(), []);
  const [coin, setCoin] = useState(3000000);

  return (
    <>
      <Navbar coin={coin}></Navbar>
      <Banner setCoin={setCoin} coin={coin}></Banner>
      <Suspense
        fallback={
          <div className="flex justify-center items-center h-screen">
            <span className="loading loading-bars loading-xs"></span>
            <span className="loading loading-bars loading-sm"></span>
            <span className="loading loading-bars loading-md"></span>
            <span className="loading loading-bars loading-lg"></span>
            <span className="loading loading-bars loading-xl"></span>
          </div>
        }
      >
        <Players
          playersPromise={playersPromise}
          setCoin={setCoin}
          coin={coin}
        ></Players>
      </Suspense>

      {/* Toastify */}
      <ToastContainer />
    </>
  );
}

export default App;
