import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  function increase1() {
    setCount(count + 1);
  }

  function increase5() {
    setCount(count + 5);
  }

  function reset() {
    setCount(0);
  }
  return (
    <div>
      <h1>{count}</h1>
      <br />
      <button onClick={increase1}>+1</button>
      <br />
      <button onClick={increase5}>+5</button>
      <br />
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default App;

import { useState } from "react";

function App() {
  const [name, setName] = useState(["radha", "krishna", "lucky"]);
  function addName() {
    setName([...name, "vrindavan"]);
  }
  function removeName(naam) {
    setName(name.filter((item) => item !== naam));
  }
  return (
    <div>
      {name.map((naam) => {
        return (
          <div>
            <h1>{naam}</h1>
            <button
              onClick={() => {
                removeName(naam);
              }}
            >
              Delete
            </button>
          </div>
        );
      })}

      <button
        onClick={() => {
          addName();
        }}
      >
        add
      </button>
    </div>
  );
}
