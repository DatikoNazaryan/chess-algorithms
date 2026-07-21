import { useState } from "react";
import { N } from "../constants/constants";

function QueensSolver() {
  const emptyBoard = () => Array(N).fill().map(() => Array(N).fill("."));
  const [board, setBoard] = useState(emptyBoard());
  const [solutions, setSolutions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [moves, setMoves] = useState([]);

  const isSafe = (board, row, col) => {
    for (let i = 0; i < row; i++) 
      if (board[i][col] === "Q") return false;

    for (let i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--) 
      if (board[i][j] === "Q") return false;

    for (let i = row - 1, j = col + 1; i >= 0 && j < N; i--, j++)
      if (board[i][j] === "Q") return false;

    return true;
  };

  const solveQueens = () => {
    const newBoard = emptyBoard();
    const result = [];

    const backtrack = (row) => {
      if (row === N) {
        result.push(newBoard.map((r) => [...r]));
        return;
      }
      for (let col = 0; col < N; col++) {
        if (isSafe(newBoard, row, col)) {
          newBoard[row][col] = "Q";
          backtrack(row + 1);
          newBoard[row][col] = ".";
        }
      }
    };

    backtrack(0);
    setSolutions(result);
    setCurrentIndex(0);
    if (result.length > 0) setBoard(result[0]);

    setSelected(null);
    setMoves([]);
  };

  const nextSolution = () => {
    if (solutions.length === 0) return;
    const next = (currentIndex + 1) % solutions.length;
    setCurrentIndex(next);
    setBoard(solutions[next]);
    setSelected(null);
    setMoves([]);
  };

  const getQueenMoves = (row, col) => {
    const directions = [
      [1, 0], [-1, 0], [0, 1], [0, -1],
      [1, 1], [1, -1], [-1, 1], [-1, -1],
    ];

    const result = [];

    for (let [dx, dy] of directions) {
      let r = row + dx;
      let c = col + dy;

      while (r >= 0 && r < N && c >= 0 && c < N) {
        result.push([r, c]);
        r += dx;
        c += dy;
      }
    }

    return result;
  };

  const handleClick = (row, col) => {
    if (board[row][col] !== "Q") return;

    if (selected && selected[0] === row && selected[1] === col) {
      setSelected(null);
      setMoves([]);
      return;
    }

    setSelected([row, col]);
    setMoves(getQueenMoves(row, col));
  };

  const isHighlighted = (row, col) => {
    return moves.some(([r, c]) => r === row && c === col);
  };

  return (
    <div>
      <div className="board">
        {board.map((row, i) => (
          <div key={i} className="row">
            {row.map((cell, j) => (
              <div
                key={j}
                onClick={() => handleClick(i, j)}
                className={`cell 
                  ${(i + j) % 2 === 0 ? "white" : "black"} 
                  ${isHighlighted(i, j) ? "highlight" : ""}
                  ${selected && selected[0] === i && selected[1] === j ? "selected" : ""}
                `}
              >
                {cell === "Q" ? "♛" : ""}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div>
        <button onClick={solveQueens}>Solve</button>
        <button onClick={nextSolution}>Next Solution</button>
      </div>

      <p>Solutions: {solutions.length}</p>
    </div>
  );
}

export default QueensSolver;