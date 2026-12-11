import { useState } from "react";

function App() {
  const [place, setPlace] = useState([]);
  const [input, setInput] = useState("");
  function addPlace() {
    if (input === "") {
      alert("enter value");
      return;
    }
    setPlace([...place, input]);
    setInput("");
  }
  return (
    <div>
      <input
        type="text"
        value={input}
        placeholder="Write braj fav places"
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={addPlace}>Add</button>
      {place.map((jagah, index) => {
        return (
          <div key={index}>
            <h3>{jagah}</h3>
            <button
              onClick={() => setPlace(place.filter((item) => item !== jagah))}
            >
              Delete
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default App;
