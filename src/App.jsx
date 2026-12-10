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

export default App;
