"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import PageHeader from "@/components/PageHeader";
import JsonResult from "@/components/JsonResult";

export default function PaymentsPage() {
  const [batchForm, setBatchForm] = useState({ invoiceIds: "", paymentMethod: "ACH", currency: "USD" });
  const [batchResult, setBatchResult] = useState<unknown>(null);
  const [batchError, setBatchError] = useState(false);

  const [approveId, setApproveId] = useState("");
  const [approveResult, setApproveResult] = useState<unknown>(null);
  const [approveError, setApproveError] = useState(false);

  const [executeId, setExecuteId] = useState("");
  const [executeResult, setExecuteResult] = useState<unknown>(null);
  const [executeError, setExecuteError] = useState(false);

  const createBatch = async () => {
    try {
      setBatchError(false);
      const invoiceIds = batchForm.invoiceIds.split(",").map((s) => s.trim()).filter(Boolean);
      const res = await api.post("/payments/batches", {
        invoiceIds,
        paymentMethod: batchForm.paymentMethod,
        currency: batchForm.currency,
      });
      setBatchResult(res);
    } catch (e) {
      setBatchResult(e);
      setBatchError(true);
    }
  };

  const approveBatch = async () => {
    try {
      setApproveError(false);
      const res = await api.post(`/payments/batches/${approveId}/approve`);
      setApproveResult(res);
    } catch (e) {
      setApproveResult(e);
      setApproveError(true);
    }
  };

  const executeBatch = async () => {
    try {
      setExecuteError(false);
      const res = await api.post(`/payments/batches/${executeId}/execute`);
      setExecuteResult(res);
    } catch (e) {
      setExecuteResult(e);
      setExecuteError(true);
    }
  };

  return (
    <div>
      <PageHeader title="Payments" description="Create payment batches, approve, and execute" />

      {/* Create Batch */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Create Payment Batch</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input placeholder="Invoice IDs (comma-separated)" value={batchForm.invoiceIds} onChange={(e) => setBatchForm({ ...batchForm, invoiceIds: e.target.value })} className="border rounded px-3 py-2 text-sm" />
          <select value={batchForm.paymentMethod} onChange={(e) => setBatchForm({ ...batchForm, paymentMethod: e.target.value })} className="border rounded px-3 py-2 text-sm">
            <option value="ACH">ACH</option>
            <option value="WIRE">WIRE</option>
            <option value="CHECK">CHECK</option>
            <option value="VIRTUAL_CARD">VIRTUAL_CARD</option>
          </select>
          <input placeholder="Currency" value={batchForm.currency} onChange={(e) => setBatchForm({ ...batchForm, currency: e.target.value })} className="border rounded px-3 py-2 text-sm" />
        </div>
        <button onClick={createBatch} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700">Create Batch</button>
        <JsonResult label="Create Batch Response" data={batchResult} error={batchError} />
      </div>

      {/* Approve Batch */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Approve Batch</h2>
        <div className="flex gap-4 items-end">
          <input placeholder="Batch ID" value={approveId} onChange={(e) => setApproveId(e.target.value)} className="border rounded px-3 py-2 text-sm flex-1" />
          <button onClick={approveBatch} className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700">Approve</button>
        </div>
        <JsonResult label="Approve Batch Response" data={approveResult} error={approveError} />
      </div>

      {/* Execute Batch */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Execute Batch</h2>
        <div className="flex gap-4 items-end">
          <input placeholder="Batch ID" value={executeId} onChange={(e) => setExecuteId(e.target.value)} className="border rounded px-3 py-2 text-sm flex-1" />
          <button onClick={executeBatch} className="bg-purple-600 text-white px-4 py-2 rounded text-sm hover:bg-purple-700">Execute</button>
        </div>
        <JsonResult label="Execute Batch Response" data={executeResult} error={executeError} />
      </div>
    </div>
  );
}
