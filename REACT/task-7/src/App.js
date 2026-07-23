import React from 'react';

class Cart extends React.Component {
  render() {
    return (
      <tr>
        <td>{this.props.itemname}</td>
        <td>{this.props.price}</td>
      </tr>
    );
  }
}

class OnlineShopping extends React.Component {
  constructor(props) {
    super(props);
    this.cartItems = [
      { itemname: 'Laptop', price: 55000 },
      { itemname: 'Headphones', price: 2500 },
      { itemname: 'Keyboard', price: 1200 },
      { itemname: 'Monitor', price: 9000 },
      { itemname: 'Mouse', price: 600 }
    ];
  }

  render() {
    return (
      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <h1>Online Shopping Cart</h1>
        <table border="1" style={{ margin: '0 auto', borderCollapse: 'collapse', minWidth: '300px' }}>
          <thead>
            <tr>
              <th>Item Name</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {this.cartItems.map((item, index) => (
              <Cart key={index} itemname={item.itemname} price={item.price} />
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}

function App() {
  return <OnlineShopping />;
}

export default App;
