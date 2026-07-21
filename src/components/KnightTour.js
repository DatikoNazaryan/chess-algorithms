import { useState } from "react";
import { N, knightMoves } from "../constants/constants";

function KnightTour() {
  const [board, setBoard] = useState(Array(N).fill().map(() => Array(N).fill(-1)));
  const [knightPos, setKnightPos] = useState({x: 0, y: 0});
  const [validMoves, setValidMoves] = useState([]);
  const [currentStep, setCurrentStep] = useState(-1);

  const getKnightValidMoves = (x, y, tempBoard) => {
    const moves = [];
    for(let [dx, dy] of knightMoves){
      const nx = x + dx, ny = y + dy;
      if(nx >= 0 && ny >= 0 && nx < N && ny < N && tempBoard[nx][ny] === -1) moves.push([nx, ny]);
    }
    setValidMoves(moves);
    return moves;
  };

  const solveKnightTourAnimated = async () => {
    const tempBoard = Array(N).fill().map(() => Array(N).fill(-1));
    const path = [];

    const isValid = (x, y) => x >= 0 && y >= 0 && x < N && y < N && tempBoard[x][y] === -1;

    const solve = (x, y, moveCount) => {
      tempBoard[x][y] = moveCount;
      path.push([x, y]);
      if(moveCount === N * N - 1) return true;
      for(let [dx, dy] of knightMoves){
        const nx = x + dx, ny = y + dy;
        if(isValid(nx, ny)) if(solve(nx, ny, moveCount + 1)) return true;
      }
      tempBoard[x][y] = -1;
      path.pop();
      return false;
    };

    solve(0, 0, 0);

    const visualBoard = Array(N).fill().map(() => Array(N).fill(-1));
    for(let i = 0; i < path.length; i++){
      const [x, y] = path[i];
      visualBoard[x][y] = i;
      setBoard(visualBoard.map(r => [...r]));
      setCurrentStep(i);
      setKnightPos({ x, y });
      getKnightValidMoves(x, y, visualBoard);
      await new Promise(res => setTimeout(res, 1000));
    }
  };

  return (
    <div>
      <div className = "board">
        {board.map((row, i)=>(
          <div key={ i } className = "row">
            {row.map((cell, j)=>(
              <div key={ j } className={`cell ${(i + j) % 2 === 0 ? "white" : "black" } ${validMoves.some(([vx, vy]) => vx === i && vy === j) ? "highlight" : ""}`}>
                {cell !== -1 && <div className="step">{cell}</div>}
                {knightPos.x === i && knightPos.y === j && <div className="knight">♞</div>}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div>
        <button onClick={solveKnightTourAnimated}>Start</button>
      </div>
    </div>
  );
}

export default KnightTour;