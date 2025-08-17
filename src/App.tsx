import { useEffect , useState } from "react"
import "./App.css"
function App() {
  const [turn , setTurn] = useState<string>("X");
  const [gameBoard , setGameBoard] = useState<string[]>(Array(9).fill(""));
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  useEffect(() => {
    document.body.style.backgroundColor = "#0f0f0f"; // softer than pure black
  }, []);
  useEffect(() => {
      if(gameBoard[0] === gameBoard[1] && gameBoard[1] === gameBoard[2] && gameBoard[0] !== ""){
        alert(`Player ${gameBoard[0]} wins!`);
        setIsGameOver(true);
      }else if (gameBoard[3] === gameBoard[4] && gameBoard[4] === gameBoard[5] && gameBoard[3] !== ""){
        alert(`Player ${gameBoard[3]} wins!`);
        setIsGameOver(true);
      }else if (gameBoard[6] === gameBoard[7] && gameBoard[7] === gameBoard[8] && gameBoard[6] !== ""){
        alert(`Player ${gameBoard[6]} wins!`);
        setIsGameOver(true);
      }else if (gameBoard[0] === gameBoard[3] && gameBoard[3] === gameBoard[6] && gameBoard[0] !== ""){
        alert(`Player ${gameBoard[0]} wins!`);
        setIsGameOver(true);
      }else if (gameBoard[1] === gameBoard[4] && gameBoard[4] === gameBoard[7] && gameBoard[1] !== ""){
        alert(`Player ${gameBoard[1]} wins!`);
        setIsGameOver(true);
      }else if (gameBoard[2] === gameBoard[5] && gameBoard[5] === gameBoard[8] && gameBoard[2] !== ""){
        alert(`Player ${gameBoard[2]} wins!`);
        setIsGameOver(true);
        setIsGameOver(true);
      }else if (gameBoard[0] === gameBoard[4] && gameBoard[4] === gameBoard[8] && gameBoard[0] !== ""){
        alert(`Player ${gameBoard[0]} wins!`);
        setIsGameOver(true);
      }else if (gameBoard[2] === gameBoard[4] && gameBoard[4] === gameBoard[6] && gameBoard[2] !== ""){
        alert(`Player ${gameBoard[2]} wins!`);
        setIsGameOver(true);
      }else if (gameBoard.includes("X") && gameBoard.includes("O") && !gameBoard.includes("")){
        alert("It's a draw!");
        setIsGameOver(true);
      }
  } , [gameBoard])
  return (
    <>
      <main className="flex flex-col items-center justify-center min-h-screen text-gray-200">
        <h1 className="text-5xl font-extrabold mb-10 tracking-wide 
                       bg-gradient-to-r from-gray-100 via-gray-300 to-gray-100 
                       text-transparent bg-clip-text drop-shadow-md">
          Start Your Game
        </h1>
        
        {/* Game Board */}
        <div className="grid grid-cols-3 gap-8 md:p-6 bg-white/5 backdrop-blur-lg 
                        rounded-2xl border border-white/10 shadow-lg md:ml-0">
          {gameBoard.map((ele, index) => (
  <button
    key={index}
    className="w-28 h-28 flex items-center justify-center text-4xl font-bold 
               bg-white/10 border border-white/20 rounded-xl 
               hover:bg-white/20 hover:scale-105 
               transition-all duration-200 ease-in-out"
    onClick={() => {
      if (gameBoard[index] === "") {
        const newGameBoard = [...gameBoard];
        newGameBoard[index] = turn;
        setGameBoard(newGameBoard);
        setTurn(turn === "X" ? "O" : "X"); // toggle turn
      }
    }}
    disabled={isGameOver || ele !== ""}
  >
    {ele === "" ? "" : ele}
  </button>
))}
        </div>

        <button className="mt-10 py-3 rounded-xl font-semibold tracking-wide 
                           bg-white/10 border border-white/20 text-gray-200 
                           hover:bg-white/20 hover:scale-105 transition-all duration-200 flex items-center justify-center"
                           onClick={() => {
                            setGameBoard(Array(9).fill(""));
                            setTurn("X");
                            setIsGameOver(false);
        }}>
          Reset Game
        </button>
      </main>
    </>
  );
}

export default App;
