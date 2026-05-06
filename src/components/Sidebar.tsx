import React from 'react';
import { 
  LayoutDashboard, 
  ArrowUpRight, 
  ArrowDownLeft, 
  CreditCard as CreditCardIcon, 
  TrendingUp, 
  Target, 
  Calendar, 
  Settings,
  Wallet
} from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
  isOpen: boolean;
}

const SidebarItem = ({ icon: Icon, label, active, onClick, isOpen }: { 
  icon: any, label: string, active?: boolean, onClick: () => void, isOpen: boolean 
}) => (
  <button
    onClick={onClick}
    className={cn(
      "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
      "hover:bg-brand-primary hover:text-white group",
      active ? "bg-brand-primary text-white shadow-lg" : "text-brand-secondary",
      !isOpen && "justify-center px-0"
    )}
    title={!isOpen ? label : undefined}
  >
    <Icon className={cn("w-5 h-5", active ? "text-brand-accent" : "group-hover:text-brand-accent")} />
    {isOpen && <span className="font-medium text-sm">{label}</span>}
  </button>
);

export const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, isOpen }) => {
  return (
    <aside className={cn(
      "fixed inset-y-0 left-0 bg-white border-r border-gray-100 transition-all duration-300 z-30 flex flex-col",
      isOpen ? "w-64" : "w-20"
    )}>
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center shadow-lg group">
          <TrendingUp className="text-brand-accent w-6 h-6 transition-transform group-hover:scale-110" />
        </div>
        {isOpen && <span className="text-xl font-black tracking-tight text-brand-primary">Cashflow</span>}
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto scrollbar-hide">
        <SidebarItem icon={LayoutDashboard} label="Dashboard" active={activeView === 'dashboard'} onClick={() => setActiveView('dashboard')} isOpen={isOpen} />
        <SidebarItem icon={Calendar} label="Visão Mensal" active={activeView === 'monthly'} onClick={() => setActiveView('monthly')} isOpen={isOpen} />
        <SidebarItem icon={Wallet} label="Lançamentos" active={activeView === 'transactions'} onClick={() => setActiveView('transactions')} isOpen={isOpen} />
        <SidebarItem icon={ArrowUpRight} label="Orçamento" active={activeView === 'budget'} onClick={() => setActiveView('budget')} isOpen={isOpen} />
        <SidebarItem icon={CreditCardIcon} label="Cartões" active={activeView === 'cards'} onClick={() => setActiveView('cards')} isOpen={isOpen} />
        <SidebarItem icon={TrendingUp} label="Investimentos" active={activeView === 'investments'} onClick={() => setActiveView('investments')} isOpen={isOpen} />
        <SidebarItem icon={Target} label="Metas" active={activeView === 'goals'} onClick={() => setActiveView('goals')} isOpen={isOpen} />
      </nav>

      <div className="p-4 border-t border-gray-50">
        <SidebarItem icon={Settings} label="Configurações" active={activeView === 'settings'} onClick={() => setActiveView('settings')} isOpen={isOpen} />
        <div className="mt-4 p-4 bg-gray-50 rounded-xl">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
            {isOpen && <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-widest transition-opacity">Sincronizado</span>}
          </div>
        </div>
      </div>
    </aside>
  );
};
