import React from 'react';
import { Plus, CreditCard as CreditCardIcon } from 'lucide-react';
import { formatCurrency } from '../lib/utils';
import { CreditCard as CardType } from '../financialTypes';

interface CardsProps {
  cards: CardType[];
  onAdd?: () => void;
}

export const Cards: React.FC<CardsProps> = ({ cards, onAdd }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-2xl text-brand-primary uppercase tracking-tighter">Seus Cartões</h3>
        <button 
          onClick={onAdd}
          className="flex items-center gap-2 bg-brand-primary text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-black/10 hover:shadow-black/20 transition-all"
        >
          <Plus className="w-4 h-4" /> Adicionar Cartão
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {cards.map((card) => (
          <div key={card.id} className="group relative">
             <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/[0.02] rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
              
              <div className="flex justify-between items-start mb-12">
                <div className="space-y-1">
                  <h4 className="text-3xl font-black text-brand-primary tracking-tighter uppercase">{card.name}</h4>
                  <p className="text-[10px] font-black text-brand-secondary uppercase tracking-[0.2em]">Crédito Platinum</p>
                </div>
                <div className="p-4 bg-brand-primary rounded-2xl shadow-xl shadow-black/10 rotate-6 group-hover:rotate-0 transition-transform">
                  <CreditCardIcon className="w-6 h-6 text-brand-accent" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-12 mb-12">
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-brand-secondary uppercase tracking-[0.2em]">Limite Disponível</p>
                  <p className="text-2xl font-black text-brand-primary">{formatCurrency(card.limit * 0.7)}</p>
                </div>
                <div className="space-y-1 text-right">
                  <p className="text-[10px] font-black text-brand-secondary uppercase tracking-[0.2em]">Fatura Atual</p>
                  <p className="text-2xl font-black text-brand-error">{formatCurrency(card.limit * 0.3)}</p>
                </div>
              </div>

              <div className="flex justify-between items-end border-t border-gray-50 pt-8">
                <div className="flex gap-8">
                  <div className="space-y-0.5">
                    <p className="text-[9px] font-black text-brand-secondary uppercase tracking-widest">Vencimento</p>
                    <p className="text-xs font-bold text-brand-primary">Dia {card.dueDay}</p>
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-[9px] font-black text-brand-secondary uppercase tracking-widest">Fechamento</p>
                    <p className="text-xs font-bold text-brand-primary">Dia {card.closingDay}</p>
                  </div>
                </div>
                <button className="px-6 py-2 bg-brand-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-black/10 hover:shadow-black/20 hover:-translate-y-0.5 transition-all">Ver Fatura</button>
              </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};
