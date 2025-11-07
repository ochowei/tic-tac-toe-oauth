
import React, { useState, useMemo } from 'react';
import { Player } from '../types';
import Board from './Board';

interface GameScreenProps {
  onLogout: () => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ onLogout }) => {
  const [squares, setSquares] = useState<Player[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState<boolean>(true);

  const calculateWinner = (currentSquares: Player[]): Player | 'Draw' | null => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
      [0, 4, 8], [2, 4, 6], // diagonals
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (currentSquares[a] && currentSquares[a] === currentSquares[b] && currentSquares[a] === currentSquares[c]) {
        return currentSquares[a];
      }
    }
    if (currentSquares.every(square => square !== null)) {
        return 'Draw';
    }
    return null;
  };

  const winner = useMemo(() => calculateWinner(squares), [squares]);
  
  const handleClick = (i: number) => {
    if (winner || squares[i]) {
      return;
    }
    const newSquares = squares.slice();
    newSquares[i] = xIsNext ? 'X' : 'O';
    setSquares(newSquares);
    setXIsNext(!xIsNext);
  };

  const resetGame = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  };
  
  let status;
  if (winner) {
    status = winner === 'Draw' ? 'It\'s a Draw!' : `Winner: ${winner}`;
  } else {
    status = `Next player: ${xIsNext ? 'X' : 'O'}`;
  }

  return (
    <div className="flex flex-col items-center p-4 sm:p-6 w-full max-w-lg mx-auto animate-fade-in">
        <header className="w-full flex justify-between items-center mb-6">
            <div className="flex items-center space-x-3">
                 <img src="https://picsum.photos/40" alt="User Avatar" className="w-10 h-10 rounded-full"/>
                 <div>
                    <p className="font-semibold text-white">Welcome</p>
                    <p className="text-sm text-gray-400">Player 1</p>
                 </div>
            </div>
            <button 
                onClick={onLogout}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition duration-300"
            >
                Logout
            </button>
        </header>

        <main className="w-full bg-gray-800 rounded-2xl shadow-2xl p-6 sm:p-8">
            <h1 className="text-3xl font-bold text-center text-cyan-400 mb-2">Tic-Tac-Toe</h1>
            <div className={`text-center text-xl font-medium mb-6 ${winner ? 'text-green-400' : 'text-gray-300'}`}>{status}</div>
            
            <Board squares={squares} onClick={handleClick} />
            
            {winner && (
                <div className="mt-6 flex justify-center">
                <button
                    onClick={resetGame}
                    className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-8 rounded-lg transition duration-300 text-lg shadow-lg"
                >
                    Play Again
                </button>
                </div>
            )}
        </main>
    </div>
  );
};

export default GameScreen;
   