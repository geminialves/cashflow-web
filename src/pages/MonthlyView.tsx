import React from 'react';
import { motion } from 'motion/react';
import { Calendar, TrendingUp, TrendingDown } from 'lucide-react';
import { formatCurrency, cn } from '../lib/utils';
import { Transaction, FinancialSummary, Category, Budget } from '../financialTypes';

interface MonthlyViewProps {
  summary: FinancialSummary;
  transactions: Transaction[];
  categories: Category[];
  budgets: Budget[];
}

export const MonthlyView: React.FC<MonthlyViewProps> = ({ summary, transactions = [], categories = [], budgets = [] }) => {
  const groupByCategory = (categories || []).map(cat => ({
    name: cat.name,
    total: (transactions || [])
      .filter(t => t.categoryId === cat.id && t.type === 'EXPENSE')
      .reduce((sum, t) => sum + t.amount, 0),
    budget: (budgets || []).find(b => b.categoryId === cat.id)?.amount || 0,
    color: cat.color
  })).filter(c => c.total > 0 || c.budget > 0);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-2xl text-brand-primary uppercase tracking-tighter">Visão Mensal</h3>
        <div className="flex bg-white rounded-xl border border-gray-100 p-1">
          <button className="px-4 py-2 bg-brand-primary text-white text-xs font-bold rounded-lg shadow-sm">Março 2025</button>
          <button className="px-4 py-2 text-brand-secondary text-xs font-bold rounded-lg hover:bg-gray-50 transition-colors">Fevereiro 2025</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h4 className="font-bold text-lg mb-6 tracking-tight uppercase tracking-widest text-[10px] text-brand-secondary">Análise de Gastos</h4>
          <div className="space-y-6">
            {groupByCategory.map((item, i) => {
              const percent = item.budget > 0 ? (item.total / item.budget) * 100 : 0;
              return (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-end">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="font-bold text-sm text-brand-primary">{item.name}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-sm font-bold text-brand-primary">{formatCurrency(item.total)}</span>
                      {item.budget > 0 && <span className="text-[10px] text-brand-secondary ml-2">/ {formatCurrency(item.budget)}</span>}
                    </div>
                  </div>
                  <div className="h-1.5 bg-gray-50 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(percent, 100)}%` }}
                      className={cn("h-full rounded-full", percent > 90 ? "bg-brand-error" : "bg-brand-accent")}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-brand-primary p-8 rounded-3xl text-white shadow-xl shadow-black/10">
            <div className="flex justify-between items-start mb-8">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40 mb-2">Balanço Mensal</p>
                <h4 className="text-3xl font-black">{formatCurrency(summary.balance)}</h4>
              </div>
              <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md">
                <Calendar className="w-6 h-6 text-brand-accent" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-1">Entradas</p>
                <p className="text-lg font-bold text-brand-accent">{formatCurrency(summary.totalIncome)}</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-1">Saídas</p>
                <p className="text-lg font-bold text-brand-error">{formatCurrency(summary.totalExpenses)}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h4 className="font-bold text-lg mb-4 tracking-tight uppercase tracking-widest text-[10px] text-brand-secondary">Insights do Mês</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <TrendingUp className="w-5 h-5 text-brand-accent mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-brand-primary">Economia em Moradia</p>
                    <p className="text-[10px] text-brand-secondary leading-relaxed font-medium">Você está 20% abaixo do orçamento previsto para esta categoria. Ótimo trabalho!</p>
                  </div>
                </div>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};
