import React from "react";

const Child = React.memo(({ value }) => {
  console.log("Child rendered");

  return (
    <div>
      <h3>Child Component</h3>
      <p>Value from Parent: {value}</p>
    </div>
  );
});

export default Child;