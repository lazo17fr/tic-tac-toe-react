import { useState } from "react";
import "./App.css";

// ----- Game types & logic (all in this file now) -----

type Player = "X" | "O";
type Board = (Player | null)[];

interface Winner {
  player: Player;
  combo: number[];
}

const WIN_COMBOS: number[][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function createEmptyBoard(): Board {
  return Array(9).fill(null);
}

function getNextPlayer(current: Player): Player {
  return current === "X" ? "O" : "X";
}

function checkWinner(board: Board): Winner | "tie" | null {
  for (const combo of WIN_COMBOS) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a], combo };
    }
  }
  if (board.every(Boolean)) return "tie";
  return null;
}

// ----- React component -----

function App() {
  const [board, setBoard] = useState<Board>(createEmptyBoard());
  const [currentPlayer, setCurrentPlayer] = useState<Player>("X");
  const [playing, setPlaying] = useState(true);
  const [message, setMessage] = useState<string>("Player X's turn");
  const [winningCombo, setWinningCombo] = useState<number[] | null>(null);

  function handleCellClick(index: number) {
    if (!playing || board[index]) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const result = checkWinner(newBoard);

    if (result === "tie") {
      setPlaying(false);
      setMessage("It's a tie!");
      setWinningCombo(null);
      return;
    }

    if (result && result !== "tie") {
      setPlaying(false);
      setMessage(`Player ${result.player} wins!`);
      setWinningCombo(result.combo);
      return;
    }

    const next = getNextPlayer(currentPlayer);
    setCurrentPlayer(next);
    setMessage(`Player ${next}'s turn`);
  }

  function handleRestart() {
    setBoard(createEmptyBoard());
    setCurrentPlayer("X");
    setPlaying(true);
    setMessage("Player X's turn");
    setWinningCombo(null);
  }

  return (
    <div className="app">
      <h1>Tic Tac Toe</h1>
      <p className="status">{message}</p>

      <div className="board">
        {board.map((value, index) => {
          const isWinning =
            winningCombo && winningCombo.includes(index);

          return (
            <button
              key={index}
              className={`cell ${isWinning ? "cell--win" : ""}`}
              onClick={() => handleCellClick(index)}
              disabled={!playing || Boolean(value)}
            >
              {value}
            </button>
          );
        })}
      </div>

      <div className="controls">
        <button onClick={handleRestart}>Restart</button>
      </div>

      <footer className="footer">
        React + TypeScript version – Internship project
      </footer>
    </div>
  );
}

export default App;

