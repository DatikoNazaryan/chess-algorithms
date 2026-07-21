import { useState } from "react";
import QueensSolver from "./components/QueensSolver";
import KnightTour from "./components/KnightTour";
import "./App.css";

function App() {
  const [mode, setMode] = useState("queens");

  return (
    <div className="container">
      <h1>Chess Algorithms</h1>
      <div>
        <button className={mode==="queens"?"active":""} onClick={() => setMode("queens")}>N-Queens</button>
        <button className={mode==="knight"?"active":""} onClick={() => setMode("knight")}>Knight Tour</button>
      </div>
      {mode==="queens" ? <QueensSolver /> : <KnightTour />}
    </div>
  );
}

export default App;