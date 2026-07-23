import React from 'react';

class CountPeople extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      entrycount: 0,
      exitcount: 0
    };
    this.updateEntry = this.updateEntry.bind(this);
    this.updateExit = this.updateExit.bind(this);
  }

  updateEntry() {
    this.setState((prevState) => ({ entrycount: prevState.entrycount + 1 }));
  }

  updateExit() {
    this.setState((prevState) => ({ exitcount: prevState.exitcount + 1 }));
  }

  render() {
    return (
      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <h1>Mall Counter</h1>
        <h3>People Entered: {this.state.entrycount}</h3>
        <h3>People Exited: {this.state.exitcount}</h3>
        <button onClick={this.updateEntry}>Login</button>
        <button onClick={this.updateExit} style={{ marginLeft: '10px' }}>Exit</button>
      </div>
    );
  }
}

export default CountPeople;
