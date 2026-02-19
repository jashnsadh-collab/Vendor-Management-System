"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import PageHeader from "@/components/PageHeader";
import JsonResult from "@/components/JsonResult";

interface ReceiptLineForm {
  poLineId: string;
  quantityReceived: string;
  acceptedQty: string;
  rejectedQty: string;
}

const emptyLine = (): ReceiptLineForm => ({ poLineId: "", quantityReceived: "1", acceptedQty: "1", rejectedQty: "0" });

export default function ReceiptsPage() {
  const [form, setForm] = useState({ poId: "", receiptType: "GOODS" });
  const [lines, setLines] = useState<ReceiptLineForm[]>([emptyLine()]);
  const [result, setResult] = useState<unknown>(null);
  const [error, setError] = useState(false);

  const addLine = () => setLines([...lines, emptyLine()]);
  const removeLine = (i: number) => setLines(lines.filter((_, idx) => idx !== i));
  const updateLine = (i: number, field: keyof ReceiptLineForm, value: string) => {
    const updated = [...lines];
    updated[i] = { ...updated[i], [field]: value };
    setLines(updated);
  };

  const createReceipt = async () => {
    try {
      setError(false);
      const res = await api.post("/receipts", {
        poId: form.poId,
        receiptType: form.receiptType,
        lines: lines.map((l) => ({
          poLineId: l.poLineId,
          quantityReceived: parseInt(l.quantityReceived),
          acceptedQty: parseInt(l.acceptedQty),
          rejectedQty: parseInt(l.rejectedQty),
        })),
      });
      setResult(res);
    } catch (e) {
      setResult(e);
      setError(true);
    }
  };

  return (
    <div>
      <PageHeader title="Receipts" description="Record goods/service receipts against purchase orders" />

      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Create Receipt</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <input placeholder="PO ID" value={form.poId} onChange={(e) => setForm({ ...form, poId: e.target.value })} className="border rounded px-3 py-2 text-sm" />
          <select value={form.receiptType} onChange={(e) => setForm({ ...form, receiptType: e.target.value })} className="border rounded px-3 py-2 text-sm">
            <option value="GOODS">GOODS</option>
            <option value="SERVICE">SERVICE</option>
            <option value="RETURN">RETURN</option>
          </select>
        </div>

        <h3 className="text-sm font-semibold text-gray-700 mb-2">Receipt Lines</h3>
        {lines.map((line, i) => (
          <div key={i} className="grid grid-cols-5 gap-2 mb-2">
            <input placeholder="PO Line ID" value={line.poLineId} onChange={(e) => updateLine(i, "poLineId", e.target.value)} className="border rounded px-2 py-1.5 text-sm" />
            <input placeholder="Qty Received" type="number" value={line.quantityReceived} onChange={(e) => updateLine(i, "quantityReceived", e.target.value)} className="border rounded px-2 py-1.5 text-sm" />
            <input placeholder="Accepted Qty" type="number" value={line.acceptedQty} onChange={(e) => updateLine(i, "acceptedQty", e.target.value)} className="border rounded px-2 py-1.5 text-sm" />
            <input placeholder="Rejected Qty" type="number" value={line.rejectedQty} onChange={(e) => updateLine(i, "rejectedQty", e.target.value)} className="border rounded px-2 py-1.5 text-sm" />
            <button onClick={() => removeLine(i)} className="text-red-500 text-sm hover:text-red-700">Remove</button>
          </div>
        ))}
        <button onClick={addLine} className="text-blue-600 text-sm hover:text-blue-800 mb-4">+ Add Line</button>
        <br />
        <button onClick={createReceipt} className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700">Create Receipt</button>
        <JsonResult label="Create Receipt Response" data={result} error={error} />
      </div>
    </div>
  );
}
