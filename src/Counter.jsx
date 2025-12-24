import React, { useState } from 'react'
import './App.css'

export default function Counter() {
    const [count,setCount] = useState(0)

    const incre = ()=>{
        setCount(count+1)

    }

    const decre = ()=>{
        setCount(count-1)

    }
    let reset = ()=>{
        setCount(0)

    }

  return (
    <>
    <div className=''>
        <h1>This is a Counter App</h1>
        <h1 className='text'>{count}</h1>
        <button onClick={incre} className='btn1'>click To Increment</button>
        <button  onClick={decre} className='btn2'>click To Decrement</button>
        <button  onClick={reset} className='btn3'>click Reset</button>
    </div>
         
      
    </>
  )
}
