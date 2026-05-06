import React from 'react';
import { cn, formatCurrency } from '../lib/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  trend?: number;
  secondaryValue?: string;
  icon: any;
  color: string;
}

export const StatCard: React.FC<StatCardProps> = ({ 
  label, value, trend, secondaryValue, icon: Icon, color 
}) => (
  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
    <div className={cn("absolute top-0 right-0 w-24 h-24 -mr-6 -mt-6 opacity-5 transition-transform group-hover:scale-110", color)}>
      <Icon className="w-full h-full" />
    </div>
    <div className="flex justify-between items-start mb-4">
      <div className={cn("p-2 rounded-lg", color.replace('text-', 'bg-').replace('500', '100').replace('text-brand-primary', 'bg-gray-100'))}>
        <Icon className={cn("w-5 h-5", color)} />
      </div>
      {trend !== undefined && (
        <div className={cn("flex items-center text-xs font-medium", trend >= 0 ? "text-green-500" : "text-red-500")}>
          {trend >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
          {Math.abs(trend)}%
        </div>
      )}
    </div>
    <h3 className="text-brand-secondary text-xs uppercase tracking-wider font-semibold mb-1">{label}</h3>
    <div className="text-2xl font-bold text-brand-primary">{value}</div>
    {secondaryValue && <div className="text-xs text-brand-secondary mt-1">{secondaryValue}</div>}
  </div>
);
