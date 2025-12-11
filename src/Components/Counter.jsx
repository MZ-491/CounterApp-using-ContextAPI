import React, { useContext } from 'react'
import { CounterContext } from '../Context/Counter'

const Counter = () => {

  const usecontext = useContext(CounterContext);

  return (
    <div>
        <button onClick={() => usecontext.setcount(usecontext.count+1)}>Increment</button>
        <button onClick={() => usecontext.setcount(usecontext.count-1)}>Decrement</button>
    </div>
  )
}

export default Counter