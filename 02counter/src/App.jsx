import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'


function App() {

  const [counter,setCounter]=useState(0)

  const addValue=()=>{
  setCounter(counter=>Math.min(counter+1,20))
  }

  const deductValue=()=>{
    setCounter(counter=>Math.max(counter-1,0))
  }
  return (
    <>
      <h1>Chai aur farhan</h1>
      <h2>Counter value: {counter}</h2>
      <button onClick={addValue}>Add value</button>
      <br/>
      <button onClick={deductValue}>remove value</button>
    </>
  )
}

export default App
