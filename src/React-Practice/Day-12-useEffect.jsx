/*import { useState } from "react";

function App() {
  const arr = [5, 10, 15];

  return (
    <div>
      {arr.map((item) => {
        return item + 5;
      })}
    </div>
  );
}

export default App;*/

////

/*import { useState, useEffect } from "react";

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Hello");
  }, [count]);

  return (
    <div>
      <h1>{count}</h1>

      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}

export default App;*/
import { useState, useEffect } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getUsers() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        if (!response.ok) {
          throw new Error("Api request Fail");
        }
        const data = await response.json();
        setUsers(data);
      } catch (error) {
        setError("Failed to fetch user");
      } finally {
        setLoading(false);
      }
    }
    getUsers();
  }, []);
  if (loading === true) {
    return <h2>Loading...</h2>;
  }
  if (error) {
    return <h2>{error}</h2>;
  }
  return (
    <div>
      {users.map((user, id) => {
        return (
          <div key={user.id}>
            <h2>{user.name}</h2>
            <h2>{user.email}</h2>
          </div>
        );
      })}
    </div>
  );
}

export default App;
