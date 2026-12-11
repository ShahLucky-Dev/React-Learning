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

export default App;
