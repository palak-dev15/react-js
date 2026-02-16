import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'

const App = () => {

  const [a, setA] = useState(0)
  const [b, setB] = useState(0)

  const aChanging = (() => {
      console.log ("Value of A is changing....")
    })

  const bChanging = ( ()=>{
    console.log ("Value of B is changing...")
  })

  useEffect (()=> {
    aChanging()
  },[a])

  useEffect (()=>{
    bChanging()
  },[b])


  return (
    <div>
      <h1>Value of A is {a}</h1>
      <h1>Value of b is {b}</h1>
      <button onClick={()=> setA(a+1)}>
        Change A
      </button>
      <button onClick={()=> setB(b+1)}>
        Change B
      </button>
    </div>
  )
}

export default App