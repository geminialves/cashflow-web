import React from 'react';
import { 
  BarChart, Bar, Cell, PieChart, Pie, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { Wallet, ArrowUpRight, ArrowDownLeft, TrendingUp } from 'lucide-react';
import { formatCurrency, formatDate, cn } from '../lib/utils';
import { Transaction, FinancialSummary, Category } from '../financialTypes';
import { StatCard } from '../components/StatCard';

interface DashboardProps {
  summary: FinancialSummary;
  transactions: Transaction[];
  categories: Category[];
  forecastIncome: number;
  forecastExpenses: number;
}

export const Dashboard: React.FC<DashboardProps> = ({ 
  summary, transactions = [], categories = [], forecastIncome, forecastExpenses 
}) => {
  const chartData = [
    { name: 'Jan', income: 4500, expense: 3200 },
    { name: 'Fev', income: 5200, expense: 3800 },
    { name: 'Mar', income: forecastIncome, expense: forecastExpenses },
  ];

  const categoryData = (categories || []).map(cat => ({
    name: cat.name,
    value: (transactions || [])
      .filter(t => t.categoryId === cat.id && t.type === 'EXPENSE')
      .reduce((sum, t) => sum + t.amount, 0),
    color: cat.color
  })).filter(c => c.value > 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Patrimônio Total" 
          value={formatCurrency(summary.totalAssets)} 
          icon={Wallet} 
          color="text-brand-primary" 
        />
        <StatCard 
          label="Receitas" 
          value={formatCurrency(summary.totalIncome)} 
          icon={ArrowUpRight} 
          color="text-brand-accent" 
          secondaryValue={`Previsto: ${formatCurrency(forecastIncome)}`}
        />
        <StatCard 
          label="Despesas" 
          value={formatCurrency(summary.totalExpenses)} 
          icon={ArrowDownLeft} 
          color="text-brand-error" 
          secondaryValue={`Previsto: ${formatCurrency(forecastExpenses)}`}
        />
        <StatCard 
          label="Investido" 
          value={formatCurrency(summary.investedAmount)} 
          icon={TrendingUp} 
          color="text-blue-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg">Receitas vs Despesas</h3>
            <div className="flex gap-4 text-xs font-medium text-brand-secondary">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-brand-accent" /> Receitas
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-brand-error" /> Despesas
              </div>
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F1F1" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#8E9299' }} />
                <YAxis hide />
                <Tooltip 
                  cursor={{ fill: '#F8F9FA' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="income" fill="#34d399" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expense" fill="#f87171" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-lg mb-6">Gastos por Categoria</h3>
          <div className="h-[250px] relative">
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center p-4">
                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                  <TrendingUp className="text-gray-300 w-6 h-6" />
                </div>
                <p className="text-xs text-brand-secondary">Assim que houver lançamentos, os insights serão gerados.</p>
              </div>
            )}
          </div>
          <div className="space-y-3 mt-4">
            {categoryData.slice(0, 3).map((cat, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="text-xs font-medium text-brand-secondary">{cat.name}</span>
                </div>
                <span className="text-xs font-bold">{formatCurrency(cat.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-bottom border-gray-50 flex justify-between items-center">
          <h3 className="font-bold text-lg">Últimos Lançamentos</h3>
          <button className="text-brand-accent text-xs font-bold hover:underline">Ver tudo</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-brand-secondary uppercase text-[10px] tracking-widest font-bold">
                <th className="px-6 py-4">Data</th>
                <th className="px-6 py-4">Descrição</th>
                <th className="px-6 py-4">Categoria</th>
                <th className="px-6 py-4">Valor</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {transactions.slice(0, 5).map((t) => {
                const category = categories.find(c => c.id === t.categoryId);
                return (
                  <tr key={t.id} className="group hover:bg-gray-50 transition-colors cursor-pointer">
                    <td className="px-6 py-4 text-xs text-brand-secondary whitespace-nowrap">{formatDate(t.date)}</td>
                    <td className="px-6 py-4 font-semibold text-sm">{t.description}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider" 
                        style={{ backgroundColor: `${category?.color}20`, color: category?.color }}>
                        {category?.name}
                      </span>
                    </td>
                    <td className={cn("px-6 py-4 font-mono text-sm font-bold", t.type === 'INCOME' ? 'text-brand-accent' : 'text-brand-error')}>
                      {t.type === 'INCOME' ? '+' : '-'}{formatCurrency(t.amount)}
                    </td>
                    <td className="px-6 py-4">
                      <div className={cn(
                        "w-2 h-2 rounded-full",
                        t.paid ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]" : "bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.4)]"
                      )} />
                    </td>
                  </tr>
                );
              })}
              {transactions.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-brand-secondary italic text-sm">
                    Nenhum lançamento encontrado para o período.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
