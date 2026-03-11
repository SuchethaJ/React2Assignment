import React, { useState, useMemo } from "react";

function ProductSearch() {

  // Dummy JSON data (large list simulation)
  const products = [
    { id: 1, name: "Apple iPhone" },
    { id: 2, name: "Samsung Galaxy" },
    { id: 3, name: "OnePlus Phone" },
    { id: 4, name: "Google Pixel" },
    { id: 5, name: "Sony Headphones" },
    { id: 6, name: "Dell Laptop" },
    { id: 7, name: "HP Laptop" },
    { id: 8, name: "Lenovo ThinkPad" },
    { id: 9, name: "Asus ZenBook" },
    { id: 10, name: "MacBook Pro" }
  ];

  const [search, setSearch] = useState("");

  // useMemo optimization
  const filteredProducts = useMemo(() => {
    console.log("Filtering running...");
    return products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Product Search</h2>

      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filteredProducts.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default ProductSearch;