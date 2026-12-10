/*function App() {
  const skills = ["html", "css", "js", "react"];

  return (
    <div>
      {skills.map((skill) => {
        return <h1>{skill}</h1>;
      })}
    </div>
  );
}*/

/*function App() {
  const products = [
    { id: 1, name: "laptop", price: 50000 },
    { id: 2, name: "mobile", price: 25000 },
    { id: 3, name: "mouse", price: 500 },
  ];

  return (
    <div>
      {products.map((product, index) => {
        return (
          <h1 key={product.id}>
            {product.name} - {product.price}
          </h1>
        );
      })}
    </div>
  );
}
export default App;*/

import ProductCard from "./assets/ProductCard";

function App() {
  const products = [
    { id: 1, name: "laptop", price: 50000 },
    { id: 2, name: "mobile", price: 25000 },
    { id: 3, name: "mouse", price: 500 },
  ];
  return (
    <div>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
        />
      ))}
    </div>
  );
}
export default App;
