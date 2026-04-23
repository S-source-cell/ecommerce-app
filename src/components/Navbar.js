import React from "react";

function Navbar({ cartCount }) {
  return (
    <nav style={{ display: "flex", justifyContent: "space-between", padding: "10px", background: "#333", color: "#fff" }}>
      <h2>E-Shop</h2>
      <h3>Cart: {cartCount}</h3>
    </nav>
  );
}

export default Navbar;