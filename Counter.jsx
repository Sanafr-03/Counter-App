import React, { Component } from 'react';

class Counter extends Component {
  state = {
    number: 1
  }

  changeIncrement = () => {
    this.setState({ number: this.state.number + 1 });
  }

  changeDecrement = () => {
    if (this.state.number > 0) {  // Simple check
      this.setState({ number: this.state.number - 1 });
    }
  }

  render() {
    return (
      <div className="class-counter">
        <h1>CLASS COMPONENT</h1>
        <h2>{this.state.number}</h2>
        <div className="buttons-container">
          <button onClick={this.changeIncrement}>
            <span>Increment</span>
          </button>
          <button 
            onClick={this.changeDecrement}
            disabled={this.state.number === 0}  // Disable at zero
          >
            <span>Decrement</span>
          </button>
        </div>
      </div>
    )
  }
}

export default Counter;