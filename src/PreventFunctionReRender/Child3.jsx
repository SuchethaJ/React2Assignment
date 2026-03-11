import React from "react";

const Child3 = React.memo(({ onClick }) => {
  console.log("Child rendered");

  return (
    <div>
      <h3>Child Component</h3>
      <button onClick={onClick}>Increase Count</button>
    </div>
  );
});

export default Child3;