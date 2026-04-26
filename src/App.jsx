import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Button from './component/Button.jsx';
import Counttext from './component/Counttext.jsx';
//import './App.css'

function App() {
  const [count, setCount] = useState(0)
  
function increment()
{
  setCount(previous => previous+1)
}
function decrement(){
  setCount(previous => previous-1)
}
function reset(){
  setCount(0)
}
  return (
    
    <>
   <div className="flex flex-col items-center justify-center h-screen gap-4">
    <div className="flex gap-3">
     <Button name="Increase" onClick={increment} className="bg-blue-700 p-2 active:bg-fuchsia-600" />
     <Button name="Decrease" onClick={decrement} className="bg-amber-600 p-2 active:bg-lime-400"/>
     <Button name="reset" onClick={reset} className="bg-orange-900 p-2 active:bg-rose-500"/></div>
     <div className="border p-6 rounded-lg  bg-white text-center w-40">
     <Counttext count={count} /></div>
     </div>
    </>
  )
}

export default App
