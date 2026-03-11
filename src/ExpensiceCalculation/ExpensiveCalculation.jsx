import React, { useState, useMemo } from "react";

function ExpensiveCalculation() {

  const [num, setNum] = useState(5);
  const [text, setText] = useState("");

  // Expensive function
  function factorial(n) {
    console.log("Calculating factorial...");
    if (n <= 1) return 1;
    return n * factorial(n - 1);
  }

  // Memoized result
  const result = useMemo(() => {
    return factorial(num);
  }, [num]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Factorial Calculator</h2>

      <input
        type="number"
        value={num}
        onChange={(e) => setNum(Number(e.target.value))}
      />

      <h3>Factorial: {result}</h3>

      <br />

      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

    </div>
  );
}

export default ExpensiveCalculation;