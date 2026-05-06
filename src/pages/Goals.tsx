import React from 'react';
import { motion } from 'motion/react';
import { Target } from 'lucide-react';
import { formatCurrency } from '../lib/utils';
import { Goal as GoalType } from '../financialTypes';

interface GoalsProps {
  goals: GoalType[];
  onAdd?: () => void;
}

export const Goals: React.FC<GoalsProps> = ({ goals, onAdd }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-2xl text-brand-primary uppercase tracking-tighter">Metas & Objetivos</h3>
        <button 
          onClick={onAdd}
          className="flex items-center gap-2 bg-brand-primary text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-black/10 hover:shadow-black/20 transition-all"
        >
          Nova Meta
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {goals.map((goal) => {
          const percent = (goal.currentAmount / goal.targetAmount) * 100;
          return (
            <div key={goal.id} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden group">
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-brand-accent/5 rounded-full blur-3xl transition-transform group-hover:scale-125" />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-4 bg-brand-primary rounded-2xl shadow-lg shadow-black/10 group-hover:rotate-6 transition-transform">
                    <Target className="text-brand-accent w-6 h-6" />
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-brand-secondary uppercase tracking-[0.2em] mb-1">Status</p>
                    <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                      Em Progressão
                    </span>
                  </div>
                </div>

                <h3 className="text-2xl font-black text-brand-primary mb-2 tracking-tight uppercase">{goal.name}</h3>
                <p className="text-sm text-brand-secondary mb-8 font-medium">Meta para conquista em Dezembro de 2025</p>

                <div className="mt-auto space-y-6">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] font-black text-brand-secondary uppercase tracking-[0.2em] mb-1">Atual</p>
                      <p className="text-2xl font-black text-brand-primary">{formatCurrency(goal.currentAmount)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-black text-brand-secondary uppercase tracking-[0.2em] mb-1">Objetivo</p>
                      <p className="text-lg font-bold text-gray-400">{formatCurrency(goal.targetAmount)}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-[11px] font-black uppercase tracking-widest">
                      <span className="text-brand-accent">{percent.toFixed(1)}% Completo</span>
                      <span className="text-brand-secondary">Faltam {formatCurrency(goal.targetAmount - goal.currentAmount)}</span>
                    </div>
                    <div className="h-4 bg-gray-100 rounded-full overflow-hidden p-1">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${percent}%` }}
                        className="h-full bg-brand-accent rounded-full shadow-[0_0_12px_rgba(52,211,153,0.3)]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
