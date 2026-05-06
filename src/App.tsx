import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { TransactionModal } from './components/TransactionModal';
import { BudgetModal } from './components/BudgetModal';
import { GoalModal } from './components/GoalModal';
import { CardModal } from './components/CardModal';
import { InvestmentModal } from './components/InvestmentModal';
import { AuthPage } from './pages/Auth';
import { Dashboard } from './pages/Dashboard';
import { Transactions } from './pages/Transactions';
import { MonthlyView } from './pages/MonthlyView';
import { Budget } from './pages/Budget';
import { Cards } from './pages/Cards';
import { Investments } from './pages/Investments';
import { Goals } from './pages/Goals';
import { Settings } from './pages/Settings';
import { Transaction, FinancialSummary, Category, Budget as BudgetType, Goal, Investment, CreditCard } from './financialTypes';
import { cn } from './lib/utils';

export default function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [user, setUser] = useState<any>(null);
  
  // Modal states
  const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false);
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [isInvestmentModalOpen, setIsInvestmentModalOpen] = useState(false);

  const [data, setData] = useState<{
    transactions: Transaction[],
    categories: Category[],
    summary: FinancialSummary,
    budgets: BudgetType[],
    goals: Goal[],
    investments: Investment[],
    creditCards: CreditCard[]
  } | null>(null);

  const [newTransaction, setNewTransaction] = useState({
    description: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    categoryId: '1',
    type: 'EXPENSE',
    paid: true
  });

  const fetchData = async () => {
    try {
      const [dataRes, summaryRes] = await Promise.all([
        fetch('/api/data'),
        fetch('/api/summary')
      ]);
      const dataJson = await dataRes.json();
      const summaryJson = await summaryRes.json();
      setData({
        ...dataJson,
        summary: summaryJson
      });
    } catch (error) {
      console.error("Failed to fetch data", error);
    }
  };

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const handleAddTransaction = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newTransaction,
          amount: parseFloat(newTransaction.amount)
        })
      });
      if (res.ok) {
        setIsTransactionModalOpen(false);
        fetchData();
        setNewTransaction({
          description: '',
          amount: '',
          date: new Date().toISOString().split('T')[0],
          categoryId: '1',
          type: 'EXPENSE',
          paid: true
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) {
    return <AuthPage onLogin={setUser} />;
  }

  if (!data) return <div className="flex items-center justify-center min-h-screen font-sans text-brand-secondary">Carregando seus dados...</div>;

  return (
    <div className="flex min-h-screen bg-[#F8F9FA] font-sans">
      <Sidebar 
        activeView={activeView} 
        setActiveView={setActiveView} 
        isOpen={isSidebarOpen} 
      />

      <main className={cn(
        "flex-1 transition-all duration-300 min-h-screen pb-20",
        isSidebarOpen ? "ml-64" : "ml-20"
      )}>
        <Header 
          onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} 
          onNewTransaction={() => setIsTransactionModalOpen(true)}
        />

        <div className="p-8 max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeView === 'dashboard' && (
                <Dashboard 
                  summary={data.summary} 
                  transactions={data.transactions} 
                  categories={data.categories}
                  forecastIncome={data.summary.forecastIncome}
                  forecastExpenses={data.summary.forecastExpenses}
                />
              )}

              {activeView === 'transactions' && (
                <Transactions 
                  transactions={data.transactions} 
                  categories={data.categories} 
                />
              )}

              {activeView === 'monthly' && (
                <MonthlyView 
                  summary={data.summary}
                  transactions={data.transactions}
                  categories={data.categories}
                  budgets={data.budgets}
                />
              )}

              {activeView === 'budget' && (
                <Budget 
                  budgets={data.budgets}
                  categories={data.categories}
                  onAdd={() => setIsBudgetModalOpen(true)}
                />
              )}

              {activeView === 'cards' && (
                <Cards cards={data.creditCards} onAdd={() => setIsCardModalOpen(true)} />
              )}

              {activeView === 'investments' && (
                <Investments investments={data.investments} onAdd={() => setIsInvestmentModalOpen(true)} />
              )}

              {activeView === 'goals' && (
                <Goals goals={data.goals} onAdd={() => setIsGoalModalOpen(true)} />
              )}

              {activeView === 'settings' && (
                <Settings />
              )}

            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Modals */}
      <TransactionModal 
        isOpen={isTransactionModalOpen} 
        onClose={() => setIsTransactionModalOpen(false)} 
        onSubmit={handleAddTransaction}
        transaction={newTransaction}
        setTransaction={setNewTransaction}
        categories={data.categories}
      />

      <BudgetModal 
        isOpen={isBudgetModalOpen} 
        onClose={() => setIsBudgetModalOpen(false)} 
        categories={data.categories}
      />

      <GoalModal 
        isOpen={isGoalModalOpen} 
        onClose={() => setIsGoalModalOpen(false)} 
      />

      <CardModal 
        isOpen={isCardModalOpen} 
        onClose={() => setIsCardModalOpen(false)} 
      />

      <InvestmentModal 
        isOpen={isInvestmentModalOpen} 
        onClose={() => setIsInvestmentModalOpen(false)} 
      />
    </div>
  );
}
