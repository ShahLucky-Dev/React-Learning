import { useState } from "react";
function App() {
  const [sakha, setSakha] = useState({
    name: "krishna",
    city: "vrindavan",
    role: "murlidhar",
  });

  function changeCity() {
    setSakha({
      ...sakha,
      city: "Govardhan",
    });
  }

  function changeRole() {
    setSakha({
      ...sakha,
      role: "giridhari",
    });
  }
  return (
    <div>
      <h1>{sakha.name}</h1>
      <h1>{sakha.city}</h1>
      <h1>{sakha.role}</h1>
      <button
        onClick={() => {
          changeCity();
        }}
      >
        changeCity
      </button>
      <button
        onClick={() => {
          changeRole();
        }}
      >
        changeRole
      </button>
    </div>
  );
}

export default App;
