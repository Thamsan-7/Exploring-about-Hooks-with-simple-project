import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
 let [counter,setCounter]=useState(0)

 const addValue=()=>{
  if (counter==20) {
    
   
    console.log(`max value reached:${counter}`);
  }
  else{
    counter=counter+1
    setCounter(counter)
    console.log(`increased:${counter}`);
   
 }
}
 const removeValue=()=>{
  if (counter==0) {
    console.log(`min value reached:${counter}`);
    
  }
  else{
  counter=counter-1
  setCounter(counter)
  console.log(`decreased:${counter}`);
  }
}
  return (
    <>
      <h1>Hello my name is thamsan </h1>
     <h2>counter value:{counter}</h2>
      <button onClick={addValue}>Click me</button>
      <br />
      <button onClick={removeValue}>remove value</button>
    </>
  )
}

export default App
