import "./Game.Module.css";
import { Field } from "../Field/Field";
import { Information } from "../Information/Information";

export default function GameLayout({
  field,
  startAgain,
  isDraw,
  isGameEnded,
  currentPlayer,
  onCellClick,
  winnerCells,
}) {
  return (
    <div>
      <h1>Крестики-Нолики</h1>
      <Information
        isDraw={isDraw}
        isGameEnded={isGameEnded}
        currentPlayer={currentPlayer}
      />
      <div className="game-board">
        <Field field={field} onCellClick={onCellClick} winnerCells={winnerCells} />
      </div>
      <button onClick={startAgain}>Начать заново</button>
    </div>
  );
}
