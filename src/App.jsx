import { useState } from "react";

import "./App.css";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Footer from "./components/Footer";
import { supabase } from "./supabase";

function App() {
  const [cart, setCart] = useState([]);
  

  const products = [
    {
      id: 1,
      name: "Gaming Laptop",
      price: 50000,
      image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
      description: "High-performance gaming laptop",
    },
    {
      id: 2,
      name: "Smart Phone",
      price: 25000,
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
      description: "Latest smartphone with amazing camera",
    },
    {
      id: 3,
      name: "Wireless Headphones",
      price: 3000,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
      description: "Noise cancelling wireless headphones",
    },
  ];
  const addToCart = async (product) => {
  const { error } = await supabase
    .from("cart")
   
    .insert([
      {
        product_id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        description: product.description,
      },
    ]);

  if (error) {
  console.log(error);
  alert(error.message);
} else {
  alert("Product added to cart!");
}
  };

 

  return (
    <>
      <Navbar cartCount={cart.length} />

      <Home />

      <ProductList
        products={products}
        addToCart={addToCart}
      />

      <Cart cart={cart} />

      <Footer />
    </>
  );
}

export default App;
