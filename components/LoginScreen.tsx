
import React from 'react';
import { GoogleIcon } from './icons/GoogleIcon';

interface LoginScreenProps {
  onLogin: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  return (
    <div className="text-center bg-gray-800 p-8 sm:p-12 rounded-2xl shadow-2xl max-w-md w-full animate-fade-in">
      <h1 className="text-4xl sm:text-5xl font-bold text-cyan-400 mb-2">Gemini</h1>
      <h2 className="text-3xl sm:text-4xl font-bold mb-4">Tic-Tac-Toe</h2>
      <p className="text-gray-400 mb-8">Sign in to start playing</p>
      <button
        onClick={onLogin}
        className="w-full bg-white text-gray-800 font-semibold py-3 px-4 rounded-lg shadow-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-400 transition-all duration-300 ease-in-out flex items-center justify-center"
      >
        <GoogleIcon className="h-6 w-6 mr-3" />
        Sign in with Google
      </button>
    </div>
  );
};

export default LoginScreen;
   