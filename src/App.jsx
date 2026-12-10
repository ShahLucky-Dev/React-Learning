import { useState } from "react";

/*function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      <button
        onClick={() => {
          setIsLoggedIn(true);
        }}
      >
        click
      </button>
      {isLoggedIn ? <h1>Welcome Lucky </h1> : <h1>Please Login </h1>}
    </div>
  );
}

export default App;
*/

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      <button
        onClick={() => {
          setIsLoggedIn(true);
        }}
      >
        login
      </button>
      {isLoggedIn && <h1>Welcome Bhai Sahabbbb</h1>}
    </div>
  );
}

export default App;
