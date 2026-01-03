fetch("data/players.json")
  .then(response => response.json())
  .then(players => {
    const player = players[0];

    document.getElementById("player-name").innerText = player.name;
    document.getElementById("player-club").innerText = player.club;
    document.getElementById("player-position").innerText = player.position;
    document.getElementById("player-value").innerText =
      "€" + (player.marketValue / 1000000).toFixed(1) + "m";
  })
  .catch(error => console.error("Data load error:", error));
