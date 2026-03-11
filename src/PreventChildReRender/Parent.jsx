import React, { useState } from "react";
import Child from "./Child";

function Parent() {

  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  return (
    <div style={{ padding: "20px" }}>
      <h2>Parent Component</h2>

      <p>Count: {count}</p>

      <button onClick={() => setCount(count + 1)}>
        Increment Count
      </button>

      <br /><br />

      <input
        type="text"
        placeholder="Type something"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <hr />

      <Child value={count} />

    </div>
  );
}

export default Parent;