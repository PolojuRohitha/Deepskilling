import React from 'react';

class Register extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      email: '',
      password: '',
      errors: {}
    };
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleChange(event) {
    const { name, value } = event.target;
    this.setState({ [name]: value });
  }

  validate() {
    const errors = {};
    const { name, email, password } = this.state;

    if (name.trim().length < 5) {
      errors.name = 'Name should have at least 5 characters';
    }
    if (!email.includes('@') || !email.includes('.')) {
      errors.email = 'Email should contain @ and .';
    }
    if (password.length < 8) {
      errors.password = 'Password should have at least 8 characters';
    }
    return errors;
  }

  handleSubmit(event) {
    event.preventDefault();
    const errors = this.validate();
    this.setState({ errors });

    if (Object.keys(errors).length === 0) {
      alert('Registration successful!');
    }
  }

  render() {
    const { errors } = this.state;
    return (
      <div style={{ maxWidth: '400px', margin: '30px auto' }}>
        <h2>Register</h2>
        <form onSubmit={this.handleSubmit}>
          <div style={{ marginBottom: '10px' }}>
            <label>Name:</label><br />
            <input type="text" name="name" value={this.state.name} onChange={this.handleChange} />
            {errors.name && <p style={{ color: 'red' }}>{errors.name}</p>}
          </div>
          <div style={{ marginBottom: '10px' }}>
            <label>Email:</label><br />
            <input type="text" name="email" value={this.state.email} onChange={this.handleChange} />
            {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
          </div>
          <div style={{ marginBottom: '10px' }}>
            <label>Password:</label><br />
            <input type="password" name="password" value={this.state.password} onChange={this.handleChange} />
            {errors.password && <p style={{ color: 'red' }}>{errors.password}</p>}
          </div>
          <button type="submit">Register</button>
        </form>
      </div>
    );
  }
}

export default Register;
