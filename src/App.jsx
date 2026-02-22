'use client';

import "./App.css";
import React from "react";
import AreaChart from "./components/AreaChart";
import PieChart from "./components/PieChart";

// ----------------------
// Mock Financial Data
// ----------------------

const spendingOverTime = [
  { month: "Jan", expenses: 4200, income: 5000 },
  { month: "Feb", expenses: 3800, income: 4800 },
  { month: "Mar", expenses: 4500, income: 5200 },
  { month: "Apr", expenses: 4000, income: 5100 },
  { month: "May", expenses: 3700, income: 5300 },
];

const categoryBreakdown = [
  { name: "Groceries", value: 8200 },
  { name: "Entertainment", value: 4200 },
  { name: "Transport", value: 6100 },
  { name: "Bills", value: 7200 },
  { name: "Other", value: 3100 },
];

// ----------------------
// Financial Calculations
// ----------------------

const totalIncome = spendingOverTime.reduce(
  (sum, m) => sum + m.income,
  0
);

const totalExpenses = spendingOverTime.reduce(
  (sum, m) => sum + m.expenses,
  0
);

const netIncome = totalIncome - totalExpenses;

const savingsRate = ((netIncome / totalIncome) * 100).toFixed(1);

const burnRate = (
  totalExpenses / spendingOverTime.length
).toFixed(0);

// Fake month-over-month growth indicator
const incomeGrowth = "+4.2%";
const expenseGrowth = "-2.1%";

// ----------------------

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100 p-8">

      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold">
            Spending Insights Dashboard
          </h1>
          <p className="text-slate-400 mt-1">
            {new Date().toLocaleDateString()}
          </p>
        </div>

        <select className="bg-slate-800 border border-slate-700 px-4 py-2 rounded-lg text-sm focus:ring-2 focus:ring-cyan-500">
          <option>Last 30 Days</option>
          <option>Last 90 Days</option>
          <option>Year to Date</option>
        </select>
      </div>

      {/* KPI SECTION */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">

        <KPI
          title="Total Income"
          value={`R${totalIncome.toLocaleString()}`}
          change={incomeGrowth}
          positive
        />

        <KPI
          title="Total Expenses"
          value={`R${totalExpenses.toLocaleString()}`}
          change={expenseGrowth}
        />

        <KPI
          title="Net Income"
          value={`R${netIncome.toLocaleString()}`}
          highlight
        />

        <KPI
          title="Savings Rate"
          value={`${savingsRate}%`}
          positive={savingsRate > 20}
        />

      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">

        {/* Area Chart */}
        <div className="col-span-2 bg-slate-900 border border-slate-700 p-6 rounded-2xl shadow-xl hover:shadow-cyan-500/10 transition-all">
          <h3 className="text-lg font-semibold mb-4">
            Weekly Income vs Expenses
          </h3>
          <AreaChart data={spendingOverTime} />
        </div>

        {/* Pie Chart */}
        <div className="bg-slate-900 border border-slate-700 p-6 rounded-2xl shadow-xl hover:shadow-indigo-500/10 transition-all">
          <h3 className="text-lg font-semibold mb-4">
            Category Breakdown
          </h3>
          <PieChart data={categoryBreakdown} />
        </div>
      </div>

      {/* Financial Insight Block */}
      <div className="bg-slate-900 border border-slate-700 p-6 rounded-2xl shadow-xl">
        <h3 className="text-lg font-semibold mb-4">
          Financial Insights
        </h3>

        <div className="space-y-3 text-slate-300 text-sm">
          <p>
            • Average monthly burn rate: 
            <span className="text-cyan-400 font-semibold">
              {" "}R{burnRate}
            </span>
          </p>

          <p>
            • Net positive cash flow of 
            <span className="text-emerald-400 font-semibold">
              {" "}R{netIncome.toLocaleString()}
            </span>
          </p>

          <p>
            • Savings rate currently at 
            <span className="text-indigo-400 font-semibold">
              {" "}{savingsRate}%
            </span>
          </p>
        </div>
      </div>

    </div>
  );
}

// ----------------------
// Reusable KPI Component
// ----------------------

function KPI({ title, value, change, positive, highlight }) {
  return (
    <div className={`bg-slate-900 border border-slate-700 p-6 rounded-2xl shadow-lg hover:-translate-y-1 hover:shadow-2xl transition-all duration-300`}>
      <p className="text-slate-400 text-sm">{title}</p>

      <h3 className={`text-2xl font-semibold mt-2 ${highlight ? "text-cyan-400" : ""}`}>
        {value}
      </h3>

      {change && (
        <p
          className={`text-xs mt-2 ${
            positive ? "text-emerald-400" : "text-red-400"
          }`}
        >
          {change} vs last month
        </p>
      )}
    </div>
  );
}

export default App;