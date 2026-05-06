import React from 'react';
import { cn } from '../lib/utils';

export const Settings: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="flex justify-between items-end border-b border-gray-100 pb-8">
         <div>
           <h3 className="font-black text-4xl text-brand-primary tracking-tighter uppercase mb-2">Configurações</h3>
           <p className="text-sm text-brand-secondary font-medium">Gerencie sua conta, preferências e integrações.</p>
         </div>
         <div className="flex gap-4">
           <button className="px-6 py-2 bg-gray-100 text-brand-secondary rounded-xl text-xs font-black uppercase tracking-widest hover:bg-gray-200 transition-colors">Cancelar</button>
           <button className="px-6 py-2 bg-brand-primary text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-xl shadow-black/10 hover:shadow-black/20 transition-all">Salvar</button>
         </div>
      </div>

      <section className="space-y-6">
        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-secondary flex items-center gap-2">
          <div className="w-1 h-1 bg-brand-accent rounded-full" /> Perfil Público
        </h4>
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-8">
          <div className="flex items-center gap-6">
             <div className="w-20 h-20 bg-brand-primary rounded-full flex items-center justify-center text-3xl font-black text-white relative group cursor-pointer">
               GA
               <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-sm font-bold">Trocar</div>
             </div>
             <div className="flex-1 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-widest text-brand-secondary ml-1">Nome Completo</label>
                    <input type="text" defaultValue="Gemini Alves" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm font-bold focus:ring-2 focus:ring-brand-accent/20" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-widest text-brand-secondary ml-1">Username</label>
                    <input type="text" defaultValue="@geminialves" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm font-bold focus:ring-2 focus:ring-brand-accent/20" />
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-secondary flex items-center gap-2">
          <div className="w-1 h-1 bg-brand-accent rounded-full" /> Notificações
        </h4>
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden divide-y divide-gray-50">
          {[
            { label: 'Relatórios Mensais', desc: 'Receba um resumo detalhado no primeiro dia de cada mês.', active: true },
            { label: 'Alerta de Gastos', desc: 'Notificar quando uma categoria atingir 90% do orçamento.', active: true },
            { label: 'Lembretes de Fatura', desc: 'Avisar 3 dias antes do fechamento do cartão.', active: false },
            { label: 'Dicas de IA', desc: 'Receba sugestões de investimentos baseadas no seu perfil.', active: true }
          ].map((item, i) => (
            <div key={i} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
              <div className="space-y-1">
                <p className="text-sm font-bold text-brand-primary">{item.label}</p>
                <p className="text-xs text-brand-secondary font-medium">{item.desc}</p>
              </div>
              <button className={cn(
                "w-12 h-6 rounded-full relative transition-colors duration-300",
                item.active ? "bg-brand-accent" : "bg-gray-200"
              )}>
                <div className={cn(
                  "absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300",
                  item.active ? "right-1" : "left-1"
                )} />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
