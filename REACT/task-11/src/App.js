import React from 'react';
import CurrencyConvertor from './CurrencyConvertor';

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = { counter: 0 };
    this.increment = this.increment.bind(this);
    this.decrement = this.decrement.bind(this);
    this.sayHello = this.sayHello.bind(this);
    this.sayWelcome = this.sayWelcome.bind(this);
    this.handleSyntheticClick = this.handleSyntheticClick.bind(this);
  }

  increment() {
    this.setState((prevState) => ({ counter: prevState.counter + 1 }));
    this.sayHello();
  }

  decrement() {
    this.setState((prevState) => ({ counter: prevState.counter - 1 }));
  }

  sayHello() {
    console.log('Hello, the counter was incremented!');
  }

  sayWelcome(message) {
    alert(message);
  }

  // Demonstrates use of the SyntheticEvent object passed by React
  handleSyntheticClick(event) {
    event.persist && event.persist();
    alert('I was clicked');
  }

  render() {
    return (
      <div style={{ textAlign: 'center', margin: '20px' }}>
        <h1>Event Examples App</h1>

        <h3>Counter: {this.state.counter}</h3>
        <button onClick={this.increment}>Increment</button>
        <button onClick={this.decrement} style={{ marginLeft: '10px' }}>Decrement</button>

        <div style={{ marginTop: '20px' }}>
          <button onClick={() => this.sayWelcome('welcome')}>Say Welcome</button>
        </div>

        <div style={{ marginTop: '20px' }}>
          <button onClick={this.handleSyntheticClick}>Trigger OnPress</button>
        </div>

        <div style={{ marginTop: '30px' }}>
          <CurrencyConvertor />
        </div>
      </div>
    );
  }
}

export default App;
