import React, { useEffect, useState } from "react";
import axios from "axios";

function ProductList({ addToCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then(res => setProducts(res.data));
  }, []);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px", padding: "10px" }}>
      {products.map(product => (
        <div key={product.id} style={{ border: "1px solid #ccc", padding: "10px" }}>
          <img src={product.image} alt="" height="100" />
          <h4>{product.title}</h4>
          <p>₹{product.price}</p>
          <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;