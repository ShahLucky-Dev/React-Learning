// import Profile from "./assets/Profile";

// <Profile />;
// <Profile />;

/*import Footer from "./assets/Footer";
import Navbar from "./assets/Navbar";
import Profile from "./assets/Profile";

function App() {
  return (
    <>
      <Profile name="Lucky" role="Frontend" />
      <Profile name="rahul" role="backend" />
      <Profile name="priya" role="Ui Designer" />
    </>
  );
}

export default App;*/

import ProductCard from "./assets/ProductCard";

function App() {
  return (
    <div>
      <ProductCard name="laptop" price={50000} category="electronics" />
      <ProductCard name="shoes" price={2000} category="fashion" />
      <ProductCard name="mouse" price={500} category="accessories" />
    </div>
  );
}

export default App;
