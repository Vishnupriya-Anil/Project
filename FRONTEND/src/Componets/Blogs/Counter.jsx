import React from 'react'
import { useState } from 'react'

const Counter = () => {
   const[counter, setcounter]= useState("hello")
  return (
    <div>
      <h2>{counter}</h2>
      <button onClick={()=> setcounter("hiiiiiii")}>submit</button>
    </div>
  )
}

export default Counter
