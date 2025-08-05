import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [step, setStep] = useState(1)
  const [counter, setCounter] = useState([{id:1, value:0}]);

  const addCounter = () => {
    setCounter([...counter, {id: counter.length + 1, value: 0}]);
  }

  const removeCounter = (id) => {
    setCounter(counter.filter(c => c.id !== id));
  }
  const incrementCount = () => {
    setCount(count + step)
  }

  const decrementCount = () => {
    setCount(count - step )
  }

  const IncrementAddCounter = (id) => {
    setCounter(counter.map(c => 
      c.id === id ? {...c, value: c.value + 1} : c
    ));
   
  }

  const DecrementRemoveCounter = (id) => {
    setCounter(counter.map(c => 
      c.id === id ? {...c, value: c.value - 1} : c
    ));
   
  }

  const  updatedCount = () => {
    setCount(preCount => preCount + 1);
    setCount(preCount => preCount + 1);
  }

  return (
    <div className="App">
      <h1>Counter App</h1>
      
      Counter : {count} <br />
      <input type='number' value={step} onChange={(e) => setStep(parseInt(e.target.value))} />
      <br /> <br />
      <button onClick={incrementCount}>Increment</button>
      <button onClick={decrementCount}>Decrement</button>
      <button onClick={updatedCount}>Update Count 2+</button>
      <h2>Counter List</h2>
      
      <button onClick={addCounter}>Add Counter</button>
      <br /><br />
      
      {counter.map((c) => (
        <li key={c.id}>
          Counter {c.id} : {c.value}
          <button onClick={() => {IncrementAddCounter(c.id)}}>IncrementCounter</button>
          <button onClick={() =>{DecrementRemoveCounter(c.id)}}>DecrementCounter</button>
          <button onClick={() => removeCounter(c.id)}>Remove</button>
        </li>
      ))}

    </div>
  );
}

export default App
