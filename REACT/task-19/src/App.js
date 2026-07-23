import React from 'react';
import GitClient from './GitClient';

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = { repos: [], loading: true, error: null };
    this.gitClient = new GitClient();
  }

  componentDidMount() {
    this.gitClient
      .getRepositories('techiesyed')
      .then((repos) => this.setState({ repos, loading: false }))
      .catch((error) => this.setState({ error: error.message, loading: false }));
  }

  render() {
    const { repos, loading, error } = this.state;

    if (loading) return <p>Loading repositories...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
      <div style={{ margin: '20px' }}>
        <h1>GitHub Repositories for techiesyed</h1>
        <ul>
          {repos.map((repo, index) => (
            <li key={index}>{repo}</li>
          ))}
        </ul>
      </div>
    );
  }
}

export default App;
