export type TransactionType = 'INCOME' | 'EXPENSE';

export interface Category {
  id: string;
  name: string;
  type: TransactionType;
  icon?: string;
  color?: string;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  date: string;
  categoryId: string;
  type: TransactionType;
  paid: boolean;
  notes?: string;
}

export interface Budget {
  id: string;
  categoryId: string;
  amount: number;
  spent: number;
  period: string; // YYYY-MM
}

export interface CreditCard {
  id: string;
  name: string;
  limit: number;
  closingDay: number;
  dueDay: number;
}

export interface CardTransaction extends Transaction {
  cardId: string;
  installments?: number;
  currentInstallment?: number;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline?: string;
}

export interface Investment {
  id: string;
  name: string;
  type: string;
  amount: number;
  return?: number;
  color?: string;
}

export interface FinancialSummary {
  totalAssets: number;
  totalIncome: number;
  totalExpenses: number;
  investedAmount: number;
  forecastIncome: number;
  forecastExpenses: number;
  balance: number;
}
