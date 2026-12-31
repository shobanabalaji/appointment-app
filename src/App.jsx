import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Appointment App</h1>
      <p>Clicks: {count}</p>
      <span><button onClick={()=> setCount(count+1)}> Add</button></span>
      <span><button onClick={()=> setCount(count+5)}> Add 5</button></span>
      <span><button onClick={()=> setCount(count-1)}> Minus</button></span>
      <span><button onClick={()=> setCount(0)}> Clear</button></span>
    </div>
  );
}

export default App;