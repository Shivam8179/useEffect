import React, { useState } from "react";
import Counter from "./Counter";   // make sure path is correct

function App() {
  const [exist, setExist] = useState(true);

  const handlerToggle = () => {
    setExist(!exist);
  };

  return (
    <div>
      <button onClick={handlerToggle}>Toggle</button>

      {exist ? (
        <Counter />
      ) : (
        <h1>Counter is not found</h1>
      )}
    </div>
  );
}

export default App;
