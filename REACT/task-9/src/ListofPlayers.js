import React from 'react';

const playersList = [
  { name: 'Rohit Sharma', score: 85 },
  { name: 'Virat Kohli', score: 92 },
  { name: 'Shubman Gill', score: 60 },
  { name: 'KL Rahul', score: 45 },
  { name: 'Hardik Pandya', score: 75 },
  { name: 'Ravindra Jadeja', score: 55 },
  { name: 'Jasprit Bumrah', score: 20 },
  { name: 'Mohammed Shami', score: 15 },
  { name: 'Kuldeep Yadav', score: 30 },
  { name: 'Shreyas Iyer', score: 68 },
  { name: 'Ishan Kishan', score: 40 }
];

function ListofPlayers() {
  // map() to create a list of player elements
  const allPlayers = playersList.map((player) => `${player.name} (${player.score})`);

  // arrow function + filter() to get players with score below 70
  const lowScorers = playersList.filter((player) => player.score < 70);

  return (
    <div>
      <h2>List of Players (ES6 map)</h2>
      <ul>
        {allPlayers.map((p, index) => (
          <li key={index}>{p}</li>
        ))}
      </ul>

      <h2>Players with score below 70 (ES6 filter/arrow function)</h2>
      <ul>
        {lowScorers.map((player, index) => (
          <li key={index}>{player.name} - {player.score}</li>
        ))}
      </ul>
    </div>
  );
}

export default ListofPlayers;
