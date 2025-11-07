
import React from 'react';
import { Player } from '../types';

interface SquareProps {
  value: Player;
  onClick: () => void;
}

const Square: React.FC<SquareProps> = ({ value, onClick }) => {
  const textClass = value === 'X' ? 'text-blue-400' : 'text-yellow-400';
  
  return (
    <button
      className="bg-gray-900 rounded-lg flex items-center justify-center text-5xl sm:text-7xl font-bold transition-all duration-200 ease-in-out hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 aspect-square"
      onClick={onClick}
    >
      <span className={`${textClass} transform transition-transform duration-300 ${value ? 'scale-100' : 'scale-0'}`}>
        {value}
      </span>
    </button>
  );
};

export default Square;
   