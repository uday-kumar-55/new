import React, { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <h2>Counter Example using useState</h2>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Click Me</button>

      {/* Image from public folder */}
      <img src="/download.jpg" alt="Download" style={{ marginTop: "20px" }} />
    </div>
  );
}

export default App;

