import React from "react";

const ProductItem = React.memo(({ product, onAdd }) => {
  console.log("Rendered:", product.title);

  return (
    <div style={{border:"1px solid gray", margin:"5px", padding:"5px"}}>
      <h4>{product.title}</h4>
      <p>${product.price}</p>
      <button onClick={() => onAdd(product.title)}>Add</button>
    </div>
  );
});

export default ProductItem;