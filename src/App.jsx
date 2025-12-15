import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'

function App() {
  
  const count=useSelector((state)=>state)
  const dispatch=useDispatch()
  return (
    <div>
      <h1>counter app</h1>
      <h3>count:{count}</h3>
      <button onClick={()=>{dispatch({type:"INCREMENT"})}}>+</button>
      <button onClick={()=>dispatch({type:'DECREMENT'})}>-</button>
    </div>
  )
}

export default App
