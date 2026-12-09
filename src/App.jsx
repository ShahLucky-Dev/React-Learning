function App() {
  return (
    <div>
      <h1>Lucky Shah </h1>
      <h2>Bca</h2>
      <h3>6th Semester</h3>
    </div>
  );
}

let price = $1000;
let category = "electornics";
function ProductCard() {
  return (
    <div>
      <h1>Laptop</h1>
      <h2>Price : {price}</h2>
      <h3>category:{category}</h3>
    </div>
  );
}

let totalExpenses = 12000;
let monthlyBudget = 20000;

function RB() {
  return (
    <>
      <h1>{monthlyBudget}</h1>
      <h1>{totalExpenses}</h1>
      <h1>Remaining Budget : {monthlyBudget - totalExpenses}</h1>
    </>
  );
}

export default App;
