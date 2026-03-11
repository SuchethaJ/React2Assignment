import React, { useEffect, useState, useMemo, useCallback } from "react";
import ProductItem from "./ProductItem";

function ProductList() {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  // Fetch products
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => setProducts(data.products));
  }, []);

  // Memoized filtering
  const filteredProducts = useMemo(() => {
    console.log("Filtering products...");
    return products.filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  // Memoized function
  const handleAdd = useCallback((title) => {
    setCart((prev) => [...prev, title]);
  }, []);

  return (
    <div style={{padding:"20px"}}>

      <h2>Product List</h2>

      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h3>Cart Count: {cart.length}</h3>

      {filteredProducts.map((product) => (
        <ProductItem
          key={product.id}
          product={product}
          onAdd={handleAdd}
        />
      ))}

    </div>
  );
}

export default ProductList;