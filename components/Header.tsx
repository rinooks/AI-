import React from 'react';
import { ShieldCheck, Home } from 'lucide-react';

interface HeaderProps {
  onReset: () => void;
}

const Header: React.FC<HeaderProps> = ({ onReset }) => {
  return (
    <header className="p-5 border-b border-white/10 flex justify-between items-center bg-white/5 backdrop-blur-sm sticky top-0 z-20">
      <div className="flex items-center gap-2 cursor-pointer" onClick={onReset}>
        <ShieldCheck className="text-blue-400 w-5 h-5" />
        <h1 className="text-base font-bold tracking-tight hover:text-blue-300 transition-colors">AI Law Check</h1>
      </div>
      <button onClick={onReset} className="text-gray-400 hover:text-white transition-colors p-1" title="처음으로">
        <Home className="w-4 h-4" />
      </button>
    </header>
  );
};

export default Header;