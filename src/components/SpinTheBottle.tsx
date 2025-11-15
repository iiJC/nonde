import { useState } from "react";
import "./SpinTheBottle.css";

interface Player {
  id: number;
  name: string;
}

const defaultPunishments = [
  "Take a shot",
  "Drink for 5 seconds",
  "Truth or dare",
  "Finish your drink",
  "Take 3 sips",
  "Drink with your non-dominant hand for next round",
  "No talking for 2 minutes or drink",
  "Swap drinks with someone"
];

function SpinTheBottle() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [newPlayerName, setNewPlayerName] = useState("");
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [alcoholicMode, setAlcoholicMode] = useState(false);
  const [punishments, setPunishments] = useState<string[]>(defaultPunishments);
  const [newPunishment, setNewPunishment] = useState("");
  const [currentPunishment, setCurrentPunishment] = useState<string | null>(
    null
  );

  const addPlayer = () => {
    if (newPlayerName.trim()) {
      setPlayers([...players, { id: Date.now(), name: newPlayerName.trim() }]);
      setNewPlayerName("");
    }
  };

  const removePlayer = (id: number) => {
    setPlayers(players.filter((p) => p.id !== id));
    if (selectedPlayer?.id === id) {
      setSelectedPlayer(null);
      setCurrentPunishment(null);
    }
  };

  const addPunishment = () => {
    if (newPunishment.trim()) {
      setPunishments([...punishments, newPunishment.trim()]);
      setNewPunishment("");
    }
  };

  const removePunishment = (index: number) => {
    setPunishments(punishments.filter((_, i) => i !== index));
  };

  const spinBottle = () => {
    if (players.length < 2 || spinning) return;

    setSpinning(true);
    setCurrentPunishment(null);

    // Random spins between 3-7 full rotations plus random angle
    const spins = 3 + Math.floor(Math.random() * 5);
    const extraDegrees = Math.floor(Math.random() * 360);
    const totalRotation = rotation + spins * 360 + extraDegrees;

    setRotation(totalRotation);

    setTimeout(() => {
      // Calculate which player is selected based on final angle
      const finalAngle = totalRotation % 360;
      const playerIndex = Math.floor((finalAngle / 360) * players.length);
      const selected = players[playerIndex];

      setSelectedPlayer(selected);
      setSpinning(false);

      // If alcoholic mode, pick random punishment
      if (alcoholicMode && punishments.length > 0) {
        const randomPunishment =
          punishments[Math.floor(Math.random() * punishments.length)];
        setCurrentPunishment(randomPunishment);
      }
    }, 3000); // 3 second spin animation
  };

  return (
    <div className="spin-the-bottle">
      <div className="mode-toggle">
        <label>
          <input
            type="checkbox"
            checked={alcoholicMode}
            onChange={(e) => setAlcoholicMode(e.target.checked)}
          />
          <span className="toggle-label">🍺 罰ゲーム (罰)</span>
        </label>
      </div>

      <div className="player-management">
        <h2>Players ({players.length})</h2>
        <div className="add-player">
          <input
            type="text"
            value={newPlayerName}
            onChange={(e) => setNewPlayerName(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addPlayer()}
            placeholder="Enter player name"
          />
          <button onClick={addPlayer}>Add Player</button>
        </div>
        <div className="player-list">
          {players.map((player) => (
            <div key={player.id} className="player-chip">
              <span>{player.name}</span>
              <button
                onClick={() => removePlayer(player.id)}
                className="remove-btn"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      {alcoholicMode && (
        <div className="punishments-section">
          <h2>Punishments</h2>
          <div className="add-punishment">
            <input
              type="text"
              value={newPunishment}
              onChange={(e) => setNewPunishment(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && addPunishment()}
              placeholder="Add custom punishment"
            />
            <button onClick={addPunishment}>Add</button>
          </div>
          <div className="punishment-list">
            {punishments.map((punishment, index) => (
              <div key={index} className="punishment-chip">
                <span>{punishment}</span>
                <button
                  onClick={() => removePunishment(index)}
                  className="remove-btn"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bottle-container">
        <div
          className={`bottle ${spinning ? "spinning" : ""}`}
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          🍾
        </div>
      </div>

      <button
        onClick={spinBottle}
        disabled={players.length < 2 || spinning}
        className="spin-button"
      >
        {spinning ? "Spinning..." : "Spin the Bottle!"}
      </button>

      {selectedPlayer && !spinning && (
        <div className="result">
          <h2>Selected: {selectedPlayer.name}</h2>
          {alcoholicMode && currentPunishment && (
            <div className="punishment-result">
              <p className="punishment-label">Punishment:</p>
              <p className="punishment-text">{currentPunishment}</p>
            </div>
          )}
        </div>
      )}

      {players.length < 2 && (
        <p className="warning">Add at least 2 players to start!</p>
      )}
    </div>
  );
}

export default SpinTheBottle;
