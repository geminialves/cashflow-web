import React from 'react';
import { motion } from 'motion/react';
import { Wallet } from 'lucide-react';
import { formatCurrency, cn } from '../lib/utils';
import { Budget as BudgetType, Category } from '../financialTypes';

interface BudgetProps {
  budgets: BudgetType[];
  categories: Category[];
  onAdd?: () => void;
}

export const Budget: React.FC<BudgetProps> = ({ budgets, categories, onAdd }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-2xl text-brand-primary uppercase tracking-tighter">Orçamentos</h3>
        <button 
          onClick={onAdd}
          className="flex items-center gap-2 bg-brand-primary text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-black/10 hover:shadow-black/20 transition-all"
        >
          Definir Orçamento
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {budgets.map((budget) => {
          const category = categories.find(c => c.id === budget.categoryId);
          const percent = Math.min((budget.spent / budget.amount) * 100, 100);
          return (
            <div key={budget.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${category?.color}20`, color: category?.color }}>
                    <Wallet className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-primary">{category?.name}</h4>
                    <p className="text-[10px] text-brand-secondary uppercase tracking-widest font-bold">Março 2025</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-brand-primary">{formatCurrency(budget.amount)}</span>
                  <p className="text-[10px] text-brand-secondary font-bold uppercase">Limite</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-brand-secondary uppercase tracking-tighter">Progresso</span>
                  <span className={cn(percent > 90 ? "text-brand-error" : "text-brand-accent")}>{percent.toFixed(0)}%</span>
                </div>
                <div className="h-2 bg-gray-50 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${percent}%` }}
                    className={cn("h-full rounded-full", percent > 90 ? "bg-brand-error" : "bg-brand-accent")}
                  />
                </div>
                <div className="flex justify-between items-center text-[10px] font-bold text-brand-secondary uppercase tracking-widest">
                  <span>Gasto: {formatCurrency(budget.spent)}</span>
                  <span>Sobra: {formatCurrency(budget.amount - budget.spent)}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
