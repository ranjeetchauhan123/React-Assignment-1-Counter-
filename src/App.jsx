import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  function incriseCount() {
    setCount(count + 1)
  }
  function decriseCounter() {
    setCount(count - 1)
  }
  function resetCounter() {
    if (count > 0 || count < 0) {
      setCount(0)

    }
  }
  return (
    <div className='main'>
      <h3 className='heading'>Counter Increse  & Decrise : <span style={{color:'yellow'}}> {count}</span></h3>

      <div className='buttons'>
        <button onClick={incriseCount}>Incrise</button>
        <button onClick={decriseCounter}>Decrise</button>
        <button onClick={resetCounter}>Reset</button>
      </div>

    </div>
  )
}

export default App
