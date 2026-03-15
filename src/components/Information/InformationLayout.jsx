import "./Information.Module.css";

export const InformationLayout = ({ isDraw, isGameEnded, currentPlayer }) => {
  return (
    <div>
      {isDraw && <p className="info">Ничья!</p>}
      {!isDraw && isGameEnded && <p className="info">Победа: {currentPlayer}</p>}
      {!isDraw && !isGameEnded && <p className="info">Ходит: {currentPlayer}</p>}
    </div>
  );
};
