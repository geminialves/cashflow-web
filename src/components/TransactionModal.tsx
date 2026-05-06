import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { Category } from '../financialTypes';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  transaction: any;
  setTransaction: (t: any) => void;
  categories: Category[];
}

export const TransactionModal: React.FC<TransactionModalProps> = ({
  isOpen, onClose, onSubmit, transaction, setTransaction, categories
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-primary/20 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-bold">Novo Lançamento</h3>
                <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <X className="w-6 h-6 text-brand-secondary" />
                </button>
              </div>

              <form onSubmit={onSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    type="button"
                    onClick={() => setTransaction({...transaction, type: 'EXPENSE'})}
                    className={cn(
                      "py-4 rounded-2xl font-bold flex items-center justify-center gap-2 border-2 transition-all",
                      transaction.type === 'EXPENSE' ? "bg-brand-error/10 border-brand-error text-brand-error" : "border-gray-100 text-brand-secondary"
                    )}
                  >
                    <ArrowDownLeft className="w-5 h-5" /> Despesa
                  </button>
                  <button 
                    type="button"
                    onClick={() => setTransaction({...transaction, type: 'INCOME'})}
                    className={cn(
                      "py-4 rounded-2xl font-bold flex items-center justify-center gap-2 border-2 transition-all",
                      transaction.type === 'INCOME' ? "bg-brand-accent/10 border-brand-accent text-brand-accent" : "border-gray-100 text-brand-secondary"
                    )}
                  >
                    <ArrowUpRight className="w-5 h-5" /> Receita
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-secondary ml-1">Descrição</label>
                    <input 
                      required
                      type="text" 
                      value={transaction.description}
                      onChange={(e) => setTransaction({...transaction, description: e.target.value})}
                      className="w-full mt-1 px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-brand-primary/10 text-brand-primary font-medium"
                      placeholder="Ex: Supermercado"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-brand-secondary ml-1">Valor</label>
                      <input 
                        required
                        type="number" 
                        step="0.01"
                        value={transaction.amount}
                        onChange={(e) => setTransaction({...transaction, amount: e.target.value})}
                        className="w-full mt-1 px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-brand-primary/10 text-brand-primary font-mono font-bold"
                        placeholder="R$ 0,00"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-brand-secondary ml-1">Data</label>
                      <input 
                        required
                        type="date" 
                        value={transaction.date}
                        onChange={(e) => setTransaction({...transaction, date: e.target.value})}
                        className="w-full mt-1 px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-brand-primary/10 text-brand-primary font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-secondary ml-1">Categoria</label>
                    <select 
                      value={transaction.categoryId}
                      onChange={(e) => setTransaction({...transaction, categoryId: e.target.value})}
                      className="w-full mt-1 px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-brand-primary/10 text-brand-primary font-medium appearance-none"
                    >
                      {categories.filter(c => c.type === transaction.type).map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-brand-primary text-white py-4 rounded-2xl font-bold shadow-xl shadow-black/10 hover:shadow-black/20 hover:-translate-y-0.5 transition-all active:translate-y-0"
                >
                  Confirmar Lançamento
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
