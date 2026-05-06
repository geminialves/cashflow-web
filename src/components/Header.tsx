import React from 'react';
import { Menu, Plus } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
  onNewTransaction: () => void;
  userName?: string;
  subTitle?: string;
}

export const Header: React.FC<HeaderProps> = ({ 
  onMenuClick, 
  onNewTransaction, 
  userName = "Gemini", 
  subTitle = "Seu resumo financeiro de Março, 2025" 
}) => {
  return (
    <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-gray-100 z-20 px-8 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <Menu className="w-5 h-5 text-brand-secondary" />
        </button>
        <div>
          <h2 className="text-xl font-bold text-brand-primary">Bom dia, {userName}! 👋</h2>
          <p className="text-xs text-brand-secondary font-medium">{subTitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button 
          onClick={onNewTransaction}
          className="flex items-center gap-2 bg-brand-primary text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-black/10 hover:shadow-black/20 hover:-translate-y-0.5 transition-all active:translate-y-0"
        >
          <Plus className="w-4 h-4" />
          <span>Novo Lançamento</span>
        </button>
      </div>
    </header>
  );
};
