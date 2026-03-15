import './Field.Module.css';

export const FieldLayout = ({field, onCellClick, winnerCells}) => {
  return (
    <ul className="field">
      {field.map((cell, index) => (
        <li
          key={index}
          className={`cell ${winnerCells.includes(index) ? "winner" : ""}`}
          onClick={() => onCellClick(index)}
        >
          {cell}
        </li>
      ))}
    </ul>
  );
};
