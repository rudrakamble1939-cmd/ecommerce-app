import Home from "../components/Home";
import ProductList from "../components/productlist";

function HomePage({ products, addToCart }) {
  return (
    <>
      <Home />

      <ProductList
        products={products}
        addToCart={addToCart}
      />
    </>
  );
}

export default HomePage;