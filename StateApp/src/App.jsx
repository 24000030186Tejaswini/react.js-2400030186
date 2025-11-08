import { useState } from 'react';


function counter() {
  const [count, setCount] = useState(0)

  return (
      
      <div>
        <h2>count: {count}</h2>
        <button onClick={() => setCount((count) => count + 1)}>Increment</button>
        <button onClick={() => setCount((count) => count - 1)}>Decrement</button>
      </div>
  )
}
     