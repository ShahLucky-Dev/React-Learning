import { useState } from "react";

function App() {
  const [name, setName] = useState("");

  function handleChange(event) {
    setName(event.target.value);
  }
  return (
    <div>
      <input type="text" value={name} onChange={handleChange} />
      <h1>Hello {name}</h1>
    </div>
  );
}

export default App;

/*function App() {
  function greet(name) {
    alert("hello " + name);
  }
  return (
    <div>
      <button
        onClick={() => {
          greet("lucky");
        }}
      >
        greet
      </button>
    </div>
  );
}

export default App;
*/

import { useState } from "react";

function App() {
  const [name, setName] = useState("");

  return (
    <div>
      <input
        type="text"
        name="name"
        onChange={(e) => {
          setName(e.target.value);
        }}
      />
      <button onClick={() => alert(name)}>click</button>
    </div>
  );
}
