import React, { useState } from 'react';

function FunctionalCounter() {
  const [number, setNumber] = useState(0);  // Default set to 0

  const increment = () => setNumber(number + 1);
  
  const decrement = () => {
    if (number > 0) {  // Won't go below 0
      setNumber(number - 1);
    }
  };

  return (
    <div className="class-counter">
      <h1>FUNCTIONAL COMPONENT</h1>
      <h2>{number}</h2>
      <div className="buttons-container">
        <button onClick={increment}>
          Increment
        </button>
        <button 
          onClick={decrement}
          disabled={number === 0}  // Disables at 0
        >
          Decrement
        </button>
      </div>
    </div>
  );
}

export default FunctionalCounter;