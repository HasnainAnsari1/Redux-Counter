import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { increment,decrement,reset } from './features/counterSlice'

function App() {

  const dispatch = useDispatch();
    const count = useSelector((state)=> state.counter.value);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Redux Counter</h1>
      <h3>{count}</h3>


      <button onClick={()=> dispatch(increment())}>Increment</button>
      <button onClick={()=> dispatch(decrement())}>Decrement</button>
      <button onClick={()=> dispatch(reset())}>Reset</button>
    </div>
  )
}

export default App
