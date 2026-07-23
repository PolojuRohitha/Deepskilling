import React from 'react';

const oddTeam = { player1: 'Rohit Sharma', player3: 'Shubman Gill', player5: 'Hardik Pandya' };
const evenTeam = { player2: 'Virat Kohli', player4: 'KL Rahul', player6: 'Ravindra Jadeja' };

// Destructuring
const { player1, player3, player5 } = oddTeam;
const { player2, player4, player6 } = evenTeam;

const T20players = ['Rohit Sharma', 'Virat Kohli', 'Suryakumar Yadav'];
const RanjiTrophyPlayers = ['Sarfaraz Khan', 'Yashasvi Jaiswal', 'Prithvi Shaw'];

// Merge feature (spread operator) of ES6
const mergedPlayers = [...T20players, ...RanjiTrophyPlayers];

function IndianPlayers() {
  return (
    <div>
      <h2>Odd Team Players (Destructuring)</h2>
      <ul>
        <li>{player1}</li>
        <li>{player3}</li>
        <li>{player5}</li>
      </ul>

      <h2>Even Team Players (Destructuring)</h2>
      <ul>
        <li>{player2}</li>
        <li>{player4}</li>
        <li>{player6}</li>
      </ul>

      <h2>Merged T20 + Ranji Trophy Players</h2>
      <ul>
        {mergedPlayers.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>
    </div>
  );
}

export default IndianPlayers;
