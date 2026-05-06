import React from 'react';
import { Plus, TrendingUp } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { formatCurrency, cn } from '../lib/utils';
import { Investment as InvestmentType } from '../financialTypes';

interface InvestmentsProps {
  investments: InvestmentType[];
  onAdd?: () => void;
}

export const Investments: React.FC<InvestmentsProps> = ({ investments = [], onAdd }) => {
  const totalInvested = (investments || []).reduce((sum, inv) => sum + inv.amount, 0);

  const investmentTypeData = [
    { name: 'Renda Fixa', value: (investments || []).filter(i => i.type === 'Renda Fixa').reduce((s, i) => s + i.amount, 0), color: '#60a5fa' },
    { name: 'Renda Variável', value: (investments || []).filter(i => i.type === 'Renda Variável').reduce((s, i) => s + i.amount, 0), color: '#4ade80' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-2xl text-brand-primary uppercase tracking-tighter">Portfólio</h3>
        <button 
          onClick={onAdd}
          className="flex items-center gap-2 bg-brand-primary text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-black/10 transition-all"
        >
          <Plus className="w-4 h-4" /> Novo Ativo
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50/30">
              <h4 className="font-black text-xs uppercase tracking-[0.2em] text-brand-secondary">Ativos em Carteira</h4>
              <div className="flex items-center gap-2 text-[10px] font-bold text-brand-accent px-3 py-1 bg-brand-accent/10 rounded-full uppercase tracking-widest">
                <TrendingUp className="w-3 h-3" /> Rendimento: +12% aa
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] font-black uppercase tracking-widest text-brand-secondary bg-gray-50/50">
                    <th className="px-8 py-4">Ativo</th>
                    <th className="px-8 py-4">Tipo</th>
                    <th className="px-8 py-4 text-right">Valor Atual</th>
                    <th className="px-8 py-4 text-right">Rentabilidade</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {investments.map((inv) => (
                    <tr key={inv.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs" style={{ backgroundColor: `${inv.color}20`, color: inv.color }}>
                            {inv.name.substring(0, 2).toUpperCase()}
                          </div>
                          <span className="font-bold text-sm text-brand-primary">{inv.name}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                         <span className="text-[10px] font-black uppercase tracking-widest text-brand-secondary">{inv.type}</span>
                      </td>
                      <td className="px-8 py-6 text-right font-black text-sm text-brand-primary">
                        {formatCurrency(inv.amount)}
                      </td>
                      <td className={cn("px-8 py-6 text-right font-bold text-xs", (inv.return || 0) >= 0 ? "text-brand-accent" : "text-brand-error")}>
                        {(inv.return || 0) > 0 ? '+' : ''}{inv.return}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
         </div>

         <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h4 className="font-black text-xs uppercase tracking-[0.2em] text-brand-secondary mb-6">Alocação de Ativos</h4>
              <div className="h-48 relative mb-8">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={investmentTypeData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={70}
                      paddingAngle={10}
                      dataKey="value"
                    >
                      {investmentTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <p className="text-[10px] font-black text-brand-secondary uppercase tracking-widest">Total</p>
                  <p className="text-lg font-black text-brand-primary">{totalInvested >= 1000 ? (totalInvested/1000).toFixed(1) + 'k' : totalInvested}</p>
                </div>
              </div>
              <div className="space-y-3">
                {investmentTypeData.map((item, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-[11px] font-bold text-brand-secondary uppercase">{item.name}</span>
                    </div>
                    <span className="text-xs font-bold text-brand-primary">{((item.value/totalInvested)*100).toFixed(0)}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-brand-primary p-8 rounded-3xl text-white shadow-xl shadow-black/10">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40 mb-2">Poder de Investimento</p>
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="text-brand-accent w-5 h-5" />
                <span className="text-2xl font-black uppercase tracking-tighter">Alto Crescimento</span>
              </div>
              <p className="text-[10px] text-white/60 leading-relaxed font-medium">Sua carteira rendeu 2.4% acima do Ibovespa no último mês. Considere reequilibrar seus fundos imobiliários.</p>
            </div>
         </div>
      </div>
    </div>
  );
};
