import Counter from './Components/Counter'
import './App.css'
import { CounterContext } from './Context/Counter'
import { useContext } from 'react';


function App() {

  const usecontext = useContext(CounterContext);

  return (
    <>
      <h1>Counter is {usecontext.count}</h1>
      <Counter />
      <Counter />
      <Counter />
      <Counter />
    </>
  )
}

export default App
