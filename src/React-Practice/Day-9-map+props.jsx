function StudentCard(props) {
  return (
    <div>
      <h1>{props.name}</h1>
      <h1>{props.age}</h1>
    </div>
  );
}

export default StudentCard;

//app.jsx
// import StudentCard from "./React-Practice/Day-9-map+props";

// function App() {
//   const students = [
//     { id: 1, name: "lucky", age: 19 },
//     { id: 2, name: "ratan", age: 19 },
//     { id: 3, name: "shivlal", age: 19 },
//   ];
//   return (
//     <div>
//       {students.map((student) => {
//         return (
//           <StudentCard key={student.id} name={student.name} age={student.age} />
//         );
//       })}
//     </div>
//   );
// }

// export default App;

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
