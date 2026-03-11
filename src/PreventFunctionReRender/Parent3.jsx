import React, { useState, useCallback } from "react";
import Child from "./Child3";

function Parent3() {

  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  const handleClick = useCallback(() => {
    setCount((c) => c + 1);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Parent Component</h2>

      <p>Count: {count}</p>

      <input
        type="text"
        placeholder="Type something"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <hr />

      <Child onClick={handleClick} />

    </div>
  );
}

export default Parent3;