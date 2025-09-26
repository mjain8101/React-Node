import { useState } from 'react'
import Header from "./components/header/header"
import Card from "./components/cards/cards"
import './App.css'

function App() {
  const [count, setCount] = useState(2)

  return (
    <>
      <Header/>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <Card/>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
