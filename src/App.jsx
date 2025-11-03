import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [counter, setCounter] = useState(0)
  // let counter = 15

  const addValue = () => {
    setCounter(counter + 1);
  }

  const removeValue = () => {
    setCounter(counter - 1);
  }

  return (
    <>

      <h1>You Clicked {counter} Times</h1>
      <h2>Counter value : {counter}</h2>
      <button onClick={addValue}>Add Value {counter} </button>
      <button onClick={removeValue}>Remove Value {counter}</button>
      <p> multiply : {counter}</p>
    </>
  )
}

export default App
