// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App

import { ConnectButton, useCurrentAccount } from "@mysten/dapp-kit";

import reactLogo from "./assets/react.svg";
import "./App.css";

import { useQueryCounterObject } from "./hooks/useQueryCounterObject";
import { useMutateCreateCounter } from "./hooks/useMutateCreateCounter";
import { useMutateIncrementCounter } from "./hooks/useMutateIncrementCounter";
import { useMutateDecrementCounter } from "./hooks/useMutateDecrementCounter";

function App() {
  const currentAccount = useCurrentAccount();

  const { data } = useQueryCounterObject();
  const { mutate: mutateCreateCounter } = useMutateCreateCounter();
  const { mutate: mutateIncrementCounter } = useMutateIncrementCounter();
  const { mutate: mutateDecrementCounter } = useMutateDecrementCounter();

  const renderButton = () => {
    if (!currentAccount) return <ConnectButton />;

    if (!data)
      return (
        <button onClick={() => mutateCreateCounter()}>
          Create Counter Object
        </button>
      );

    return (
      <>
        <div className="card">
          <button onClick={() => mutateIncrementCounter(data.id.id)}>
            +1
          </button>
        </div>

        <button className="card">{data.value}</button>

        <div className="card">
          <button onClick={() => mutateDecrementCounter(data.id.id)}>
            -1
          </button>
        </div>
      </>
    );
  };

  return (
    <>
      <div>
        <a href="https://sui.io" target="_blank">
          <img
            src="https://s3.coinmarketcap.com/static-gravity/image/5bd0f43855f6434386c59f2341c5aaf0.png"
            className="logo"
            alt="Sui logo"
          />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Sui + React</h1>
      {renderButton()}
    </>
  );
}

export default App;