import axios from 'axios';
import GitClient from './GitClient';

jest.mock('axios');

describe('Git Client Tests', () => {
  test('should return repository names for techiesyed', () => {
    const mockedResponse = {
      data: [
        { name: 'react-samples' },
        { name: 'node-api-demo' },
        { name: 'jest-testing-guide' }
      ]
    };

    axios.get.mockResolvedValue(mockedResponse);

    const gitClient = new GitClient();
    return gitClient.getRepositories('techiesyed').then((repoNames) => {
      expect(repoNames).toEqual(['react-samples', 'node-api-demo', 'jest-testing-guide']);
      expect(axios.get).toHaveBeenCalledWith('https://api.github.com/users/techiesyed/repos');
    });
  });
});
