import React from 'react';
import { X, Plus } from 'lucide-react';
import { formatDate, formatCurrency, cn } from '../lib/utils';
import { Transaction, Category } from '../financialTypes';

interface TransactionsProps {
  transactions: Transaction[];
  categories: Category[];
}

export const Transactions: React.FC<TransactionsProps> = ({ transactions, categories }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-2xl text-brand-primary">Lançamentos</h3>
        <div className="flex gap-2">
          <input 
            type="text" 
            placeholder="Pesquisar..." 
            className="px-4 py-2 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="text-brand-secondary uppercase text-[10px] tracking-widest font-bold bg-gray-50/50">
              <th className="px-6 py-4">Data</th>
              <th className="px-6 py-4">Descrição</th>
              <th className="px-6 py-4">Categoria</th>
              <th className="px-6 py-4 text-right">Valor</th>
              <th className="px-6 py-4 text-center">Status</th>
              <th className="px-6 py-4 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 text-sm">
            {transactions.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((t) => {
              const category = categories.find(c => c.id === t.categoryId);
              return (
                <tr key={t.id} className="group hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">{formatDate(t.date)}</td>
                  <td className="px-6 py-4 font-semibold">{t.description}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 rounded text-[10px] uppercase font-bold" style={{ backgroundColor: `${category?.color}20`, color: category?.color }}>
                      {category?.name}
                    </span>
                  </td>
                  <td className={cn("px-6 py-4 text-right font-mono font-bold", t.type === 'INCOME' ? 'text-brand-accent' : 'text-brand-error')}>
                    {t.type === 'INCOME' ? '+' : '-'}{formatCurrency(t.amount)}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className={cn(
                      "mx-auto w-6 h-6 rounded-full flex items-center justify-center transition-all",
                      t.paid ? "bg-green-100 text-green-600" : "bg-yellow-100 text-yellow-600"
                    )}>
                      {t.paid ? <Plus className="w-3 h-3 rotate-45" /> : <div className="w-1.5 h-1.5 rounded-full bg-current" />}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-gray-300 hover:text-brand-primary transition-colors">
                      <X className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
