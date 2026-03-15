import { useState } from "react";
import GameLayout from "./GameLayout";

const WIN_PATTERNS = [
  // Варианты побед по горизонтали
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  // Варианты побед по вертикали
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  // Варианты побед по диагонали
  [0, 4, 8],
  [2, 4, 6],
];

export default function Game() {
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [isGameEnded, setIsGameEnded] = useState(false);
  const [isDraw, setIsDraw] = useState(false);
  const [field, setField] = useState(["", "", "", "", "", "", "", "", ""]);
  const [winnerCells, setWinnerCells] = useState([]);

  const startAgain = () => {
    setCurrentPlayer("X");
    setIsGameEnded(false);
    setIsDraw(false);
    setWinnerCells([]);
    setField(["", "", "", "", "", "", "", "", ""]);
  };

  const onCellClick = (index) => {
    if (isGameEnded || isDraw || field[index] !== "") return;

    const newField = [...field];
    newField[index] = currentPlayer;
    setField(newField);

    for (const pattern of WIN_PATTERNS) {
      const [a, b, c] = pattern;
      if (
        newField[a] &&
        newField[a] === newField[b] &&
        newField[a] === newField[c]
      ) {
        setIsGameEnded(true);
        setWinnerCells(pattern);
        return;
      }
    }

    if (!newField.includes("")) {
      setIsDraw(true);
    }

    if (!isGameEnded || !isDraw) {
      setCurrentPlayer((prev) => (prev === "X" ? "O" : "X"));
    }
  };

  return (
    <GameLayout
      field={field}
      startAgain={startAgain}
      isDraw={isDraw}
      isGameEnded={isGameEnded}
      currentPlayer={currentPlayer}
      onCellClick={onCellClick}
      winnerCells={winnerCells}
    />
  );
}
