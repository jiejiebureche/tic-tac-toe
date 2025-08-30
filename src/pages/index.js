import { useState } from "react";

export default function Home() {
  const [players, setPlayers] = useState({ x: "", o: "" });
  const [namesEntered, setNamesEntered] = useState(false);
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [scores, setScores] = useState({ x: 0, o: 0, draws: 0 });

  const handleNameSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const p1 = formData.get("player1");
    const p2 = formData.get("player2");
    setPlayers({ x: p1, o: p2 });
    setNamesEntered(true);
  };

  const winner = calculateWinner(board);

  const handleClick = (i) => {
    if (board[i] || winner) return;
    const newBoard = [...board];
    newBoard[i] = xIsNext ? "X" : "O";
    setBoard(newBoard);
    setXIsNext(!xIsNext);

    const newWinner = calculateWinner(newBoard);
    if (newWinner) {
      setScores((prev) => ({
        ...prev,
        [newWinner.toLowerCase()]: prev[newWinner.toLowerCase()] + 1,
      }));
    } else if (!newBoard.includes(null)) {
      setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
    }
  };

  const resetBoard = () => {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-6 bg-gradient-to-br from-[#1a2236] via-[#151a28] to-black text-white font-jost">
      <h1 className="text-4xl font-bold text-[#7da0c4] drop-shadow-lg mb-6">
        Tic Tac Toe
      </h1>

      {!namesEntered ? (
        <form
          onSubmit={handleNameSubmit}
          className="flex flex-col gap-4 bg-[#151a28] p-6 rounded-2xl shadow-lg w-80"
        >
          <input
            name="player1"
            placeholder="Player 1 Name (X)"
            required
            className="p-3 border border-[#25304a] rounded-lg bg-[#1a2236] text-white focus:ring-2 focus:ring-[#7da0c4] outline-none"
          />
          <input
            name="player2"
            placeholder="Player 2 Name (O)"
            required
            className="p-3 border border-[#25304a] rounded-lg bg-[#1a2236] text-white focus:ring-2 focus:ring-pink-300 outline-none"
          />
          <button
            type="submit"
            className="bg-[#25304a] text-white font-semibold p-3 rounded-lg hover:bg-[#1a2236] transition"
          >
            Start Game
          </button>
        </form>
      ) : (
        <>
          <div className="mb-6 text-lg text-center">
            <p className="font-semibold">
              {players.x} (<span className="text-[#7da0c4]">X</span>) vs{" "}
              {players.o} (<span className="text-pink-300">O</span>)
            </p>
            <p className="mt-2 text-xl">
              {winner ? (
                <span className="font-bold text-green-400 animate-pulse">
                  {players[winner.toLowerCase()]} ({winner}) Wins!
                </span>
              ) : board.includes(null) ? (
                <span className="font-medium">
                  Next Turn:{" "}
                  {xIsNext ? (
                    <span className="text-[#7da0c4] font-bold">{players.x}</span>
                  ) : (
                    <span className="text-pink-300 font-bold">{players.o}</span>
                  )}
                </span>
              ) : (
                <span className="font-bold text-yellow-400">It's a Draw!</span>
              )}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6">
            {board.map((cell, i) => (
              <button
                key={i}
                onClick={() => handleClick(i)}
                className="w-24 h-24 text-3xl font-bold bg-[#151a28] border border-[#25304a] rounded-xl shadow-md hover:bg-[#1a2236] transition"
              >
                {cell === "X" ? (
                  <span className="text-[#7da0c4]">{cell}</span>
                ) : cell === "O" ? (
                  <span className="text-pink-300">{cell}</span>
                ) : (
                  ""
                )}
              </button>
            ))}
          </div>

          <button
            onClick={resetBoard}
            className="mb-6 bg-[#25304a] text-white font-semibold p-3 rounded-lg hover:bg-[#1a2236] transition"
          >
            Reset Board
          </button>

          <div className="bg-[#151a28] p-6 rounded-xl shadow-lg w-72 text-center">
            <h2 className="text-xl font-bold text-[#7da0c4] mb-3">Scoreboard</h2>
            <p className="font-medium">
              <span className="text-[#7da0c4]">{players.x} (X)</span>:{" "}
              <span className="font-bold">{scores.x}</span>
            </p>
            <p className="font-medium">
              <span className="text-pink-300">{players.o} (O)</span>:{" "}
              <span className="font-bold">{scores.o}</span>
            </p>
            <p className="font-medium text-yellow-400">
              Draws: <span className="font-bold">{scores.draws}</span>
            </p>
          </div>
        </>
      )}
    </main>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
