import React from 'react';

class Getuser extends React.Component {
  constructor(props) {
    super(props);
    this.state = { user: null, loading: true, error: null };
  }

  componentDidMount() {
    fetch('https://randomuser.me/api/')
      .then((response) => response.json())
      .then((data) => {
        const result = data.results[0];
        this.setState({ user: result, loading: false });
      })
      .catch((error) => {
        this.setState({ error: error.message, loading: false });
      });
  }

  render() {
    const { user, loading, error } = this.state;

    if (loading) return <p>Loading user...</p>;
    if (error) return <p>Error fetching user: {error}</p>;

    return (
      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <h2>{user.name.title} {user.name.first}</h2>
        <img src={user.picture.large} alt={user.name.first} />
      </div>
    );
  }
}

export default Getuser;
