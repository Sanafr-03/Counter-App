import React from 'react';
import Counter from './Counter';
import FunctionalCounter from './FunctionCounter';
import './App.css';

function App() {
  return (
    <div>
      <h1 className="page-title">Assignment 1: Counter Application</h1>
      <div className="counters-container">
        <Counter />
        <FunctionalCounter />
      </div>
    </div>
  );
}

export default App;