import { FieldLayout } from "./FieldLayout";


export const Field = ({field, onCellClick, winnerCells}) => {
  return (
    <FieldLayout field={field} onCellClick={onCellClick} winnerCells={winnerCells} />
  );
};
