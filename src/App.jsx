import { useState } from "react";
/*
function App() {
  const [count, setCount] = useState(0);

  function increace() {
    setCount(count + 1);
  }

  function decreace() {
    setCount(count - 1);
  }

  function reset() {
    setCount(0);
  }
  return (
    <div>
      <h1>{count}</h1>

      <button onClick={increace}>+ </button>
      <button onClick={decreace}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default App;*/

function App() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");

  function Add() {
    setTasks([...tasks, task]);
  }
  return (
    <div>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={Add}>Add</button>
      {tasks.map((task, index) => {
        return (
          <div key={index}>
            <li>{task}</li>
            <button>Delete</button>
          </div>
        );
      })}
    </div>
  );
}

export default App;
