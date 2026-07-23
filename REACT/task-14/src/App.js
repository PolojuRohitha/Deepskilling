import React from 'react';
import ThemeContext from './ThemeContext';
import EmployeesList from './EmployeesList';

const employees = [
  { id: 1, name: 'Ananya Iyer', designation: 'Software Engineer' },
  { id: 2, name: 'Rahul Verma', designation: 'QA Analyst' },
  { id: 3, name: 'Divya Nair', designation: 'Project Manager' }
];

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = { theme: 'light' };
    this.toggleTheme = this.toggleTheme.bind(this);
  }

  toggleTheme() {
    this.setState((prevState) => ({
      theme: prevState.theme === 'light' ? 'dark' : 'light'
    }));
  }

  render() {
    return (
      <ThemeContext.Provider value={this.state.theme}>
        <div style={{ margin: '20px' }}>
          <h1>Employee Management App</h1>
          <button onClick={this.toggleTheme}>Toggle Theme</button>
          <EmployeesList employees={employees} />
        </div>
      </ThemeContext.Provider>
    );
  }
}

export default App;
