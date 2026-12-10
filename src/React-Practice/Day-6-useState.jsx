/*import { useState } from "react";

function App() {
  const [count, seCount] = useState(0);

  function increase() {
    seCount(count + 1);
  }

  function decreace() {
    seCount(count - 2);
  }

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={increase}>+</button>
      <button onClick={decreace}>-</button>
    </div>
  );
}

export default App;*/

import { useState } from "react";

/*function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>{count}</h1>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        +
      </button>
      <button
        onClick={() => {
          setCount(count - 1);
        }}
      >
        -
      </button>
      <button
        onClick={() => {
          setCount(0);
        }}
      >
        Reset
      </button>
    </div>
  );
}

export default App;*/

/*import { useState } from "react";

function App() {
  const [name, setName] = useState("lucky");

  return (
    <div>
      <h1>{name}</h1>
      <button
        onClick={() => {
          setName("rahul");
        }}
      >
        ChangeName
      </button>
    </div>
  );
}
export default App;*/

function App() {
  const [count, setCount] = useState(0);

  function increase() {
    setCount(count + 3);
  }
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={increase}>+</button>
    </div>
  );
}

export default App;
