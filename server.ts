import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs";
import { Transaction, Category, Budget, CreditCard, Goal } from "./src/financialTypes";

const DATA_FILE = path.join(process.cwd(), "data", "db.json");

// Ensure data directory exists
if (!fs.existsSync(path.join(process.cwd(), "data"))) {
  fs.mkdirSync(path.join(process.cwd(), "data"));
}

// Initial data if file doesn't exist
const initialData = {
  transactions: [
    { id: "1", description: "Salário Mensal", amount: 5000, date: "2025-03-01", categoryId: "5", type: "INCOME", paid: true },
    { id: "2", description: "Aluguel", amount: 1500, date: "2025-03-05", categoryId: "2", type: "EXPENSE", paid: true },
    { id: "3", description: "Supermercado", amount: 450, date: "2025-03-07", categoryId: "1", type: "EXPENSE", paid: true },
    { id: "4", description: "Combustível", amount: 200, date: "2025-03-10", categoryId: "3", type: "EXPENSE", paid: true },
    { id: "5", description: "Internet", amount: 100, date: "2025-03-12", categoryId: "2", type: "EXPENSE", paid: true },
    { id: "6", description: "Jantar fora", amount: 120, date: "2025-03-15", categoryId: "4", type: "EXPENSE", paid: false },
  ],
  categories: [
    { id: "1", name: "Alimentação", type: "EXPENSE", color: "#f87171" },
    { id: "2", name: "Moradia", type: "EXPENSE", color: "#60a5fa" },
    { id: "3", name: "Transporte", type: "EXPENSE", color: "#fbbf24" },
    { id: "4", name: "Lazer", type: "EXPENSE", color: "#4ade80" },
    { id: "5", name: "Salário", type: "INCOME", color: "#34d399" },
  ],
  budgets: [
    { id: "1", categoryId: "1", amount: 1000, spent: 450, period: "2025-03" },
    { id: "2", categoryId: "2", amount: 2000, spent: 1600, period: "2025-03" },
  ],
  creditCards: [
    { id: "1", name: "Nubank Ultra", limit: 12000, closingDay: 25, dueDay: 2 },
    { id: "2", name: "Itaú Click", limit: 5000, closingDay: 10, dueDay: 17 },
  ],
  goals: [
    { id: "1", name: "Reserva de Emergência", targetAmount: 10000, currentAmount: 3500 },
    { id: "2", name: "Viagem Europeia", targetAmount: 15000, currentAmount: 1200 },
    { id: "3", name: "Novo iPhone", targetAmount: 8500, currentAmount: 4200 },
  ],
  investments: [
    { id: "1", name: "Tesouro Selic", type: "Renda Fixa", amount: 5000, return: 12.5, color: "#60a5fa" },
    { id: "2", name: "CDB Banco Inter", type: "Renda Fixa", amount: 3000, return: 11.0, color: "#fbbf24" },
    { id: "3", name: "FII HGLG11", type: "Renda Variável", amount: 2500, return: 9.8, color: "#4ade80" },
    { id: "4", name: "Ações PETR4", type: "Renda Variável", amount: 1500, return: -2.3, color: "#f87171" },
  ],
};

if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
}

function readData() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
}

function writeData(data: any) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/data", (req, res) => {
    const data = readData();
    res.json({
      transactions: data.transactions || [],
      categories: data.categories || [],
      budgets: data.budgets || [],
      creditCards: data.creditCards || [],
      goals: data.goals || [],
      investments: data.investments || []
    });
  });

  app.post("/api/transactions", (req, res) => {
    const data = readData();
    const newTransaction = { ...req.body, id: Math.random().toString(36).substr(2, 9) };
    data.transactions.push(newTransaction);
    writeData(data);
    res.json(newTransaction);
  });

  app.get("/api/summary", (req, res) => {
    const data = readData();
    const now = new Date();
    const currentMonth = now.toISOString().slice(0, 7);

    const monthTransactions = data.transactions.filter((t: Transaction) => t.date.startsWith(currentMonth));
    
    const totalIncome = monthTransactions
      .filter((t: Transaction) => t.type === "INCOME" && t.paid)
      .reduce((acc: number, t: Transaction) => acc + t.amount, 0);
      
    const totalExpenses = monthTransactions
      .filter((t: Transaction) => t.type === "EXPENSE" && t.paid)
      .reduce((acc: number, t: Transaction) => acc + t.amount, 0);

    const investedAmount = data.investments?.reduce((acc: number, i: any) => acc + i.amount, 0) || 0;

    const forecastIncome = monthTransactions
      .filter((t: Transaction) => t.type === "INCOME")
      .reduce((acc: number, t: Transaction) => acc + t.amount, 0);

    const forecastExpenses = monthTransactions
      .filter((t: Transaction) => t.type === "EXPENSE")
      .reduce((acc: number, t: Transaction) => acc + t.amount, 0);

    res.json({
      totalAssets: (totalIncome - totalExpenses) + investedAmount, 
      totalIncome,
      totalExpenses,
      investedAmount,
      forecastIncome,
      forecastExpenses,
      balance: totalIncome - totalExpenses
    });
  });

  // Vite placement
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
