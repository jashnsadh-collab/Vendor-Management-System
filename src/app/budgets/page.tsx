"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { BUDGET_LINES } from "@/lib/seeds";
import PageHeader from "@/components/PageHeader";
import JsonResult from "@/components/JsonResult";
import { BudgetAvailability } from "@/lib/types";

export default function BudgetsPage() {
  const [budgetLineId, setBudgetLineId] = useState(BUDGET_LINES[0].id);
  const [amount, setAmount] = useState("1000");
  const [result, setResult] = useState<BudgetAvailability | null>(null);
  const [rawResult, setRawResult] = useState<unknown>(null);
  const [error, setError] = useState(false);

  const checkAvailability = async () => {
    try {
      setError(false);
      const res = await api.get(`/budgets/${budgetLineId}/availability?amount=${amount}`);
      setRawResult(res);
      setResult(res as BudgetAvailability);
    } catch (e) {
      setRawResult(e);
      setResult(null);
      setError(true);
    }
  };

  return (
    <div>
      <PageHeader title="Budget Availability" description="Check budget line availability before committing spend" />

      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Check Availability</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <select value={budgetLineId} onChange={(e) => setBudgetLineId(e.target.value)} className="border rounded px-3 py-2 text-sm">
            {BUDGET_LINES.map((bl) => (
              <option key={bl.id} value={bl.id}>{bl.label}</option>
            ))}
          </select>
          <input placeholder="Amount" type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} className="border rounded px-3 py-2 text-sm" />
        </div>
        <button onClick={checkAvailability} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700">Check</button>

        {result && (
          <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-gray-50 rounded p-3 text-center">
              <p className="text-xs text-gray-500">Allocated</p>
              <p className="text-lg font-semibold">${Number(result.allocated).toLocaleString()}</p>
            </div>
            <div className="bg-gray-50 rounded p-3 text-center">
              <p className="text-xs text-gray-500">Committed</p>
              <p className="text-lg font-semibold">${Number(result.committed).toLocaleString()}</p>
            </div>
            <div className="bg-gray-50 rounded p-3 text-center">
              <p className="text-xs text-gray-500">Consumed</p>
              <p className="text-lg font-semibold">${Number(result.consumed).toLocaleString()}</p>
            </div>
            <div className="bg-gray-50 rounded p-3 text-center">
              <p className="text-xs text-gray-500">Available</p>
              <p className="text-lg font-semibold">${Number(result.available).toLocaleString()}</p>
            </div>
            <div className={`rounded p-3 text-center ${result.canProceed ? "bg-green-50" : "bg-red-50"}`}>
              <p className="text-xs text-gray-500">Can Proceed</p>
              <p className={`text-lg font-bold ${result.canProceed ? "text-green-600" : "text-red-600"}`}>
                {result.canProceed ? "YES" : "NO"}
              </p>
            </div>
          </div>
        )}

        <JsonResult label="Budget Availability Response" data={rawResult} error={error} />
      </div>
    </div>
  );
}
