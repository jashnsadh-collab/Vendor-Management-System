"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { CATEGORIES, VENDORS } from "@/lib/seeds";
import PageHeader from "@/components/PageHeader";
import JsonResult from "@/components/JsonResult";

interface POLineForm {
  categoryId: string;
  description: string;
  quantityOrdered: string;
  unitPrice: string;
}

const emptyLine = (): POLineForm => ({ categoryId: CATEGORIES[0].id, description: "", quantityOrdered: "1", unitPrice: "" });

export default function PurchaseOrdersPage() {
  const [form, setForm] = useState({ vendorId: VENDORS[0].id, requisitionId: "", currency: "USD", expectedDeliveryDate: "" });
  const [lines, setLines] = useState<POLineForm[]>([emptyLine()]);
  const [createResult, setCreateResult] = useState<unknown>(null);
  const [createError, setCreateError] = useState(false);

  const [issueId, setIssueId] = useState("");
  const [issueResult, setIssueResult] = useState<unknown>(null);
  const [issueError, setIssueError] = useState(false);

  const addLine = () => setLines([...lines, emptyLine()]);
  const removeLine = (i: number) => setLines(lines.filter((_, idx) => idx !== i));
  const updateLine = (i: number, field: keyof POLineForm, value: string) => {
    const updated = [...lines];
    updated[i] = { ...updated[i], [field]: value };
    setLines(updated);
  };

  const createPO = async () => {
    try {
      setCreateError(false);
      const res = await api.post("/purchase-orders", {
        ...form,
        requisitionId: form.requisitionId || null,
        lines: lines.map((l) => ({
          categoryId: l.categoryId,
          description: l.description,
          quantityOrdered: parseInt(l.quantityOrdered),
          unitPrice: parseFloat(l.unitPrice),
        })),
      });
      setCreateResult(res);
    } catch (e) {
      setCreateResult(e);
      setCreateError(true);
    }
  };

  const issuePO = async () => {
    try {
      setIssueError(false);
      const res = await api.post(`/purchase-orders/${issueId}/issue`);
      setIssueResult(res);
    } catch (e) {
      setIssueResult(e);
      setIssueError(true);
    }
  };

  return (
    <div>
      <PageHeader title="Purchase Orders" description="Create and issue purchase orders" />

      {/* Create PO */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Create Purchase Order</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Vendor</label>
            <select value={form.vendorId} onChange={(e) => setForm({ ...form, vendorId: e.target.value })} className="border rounded px-3 py-2 text-sm w-full">
              {VENDORS.map((v) => (
                <option key={v.id} value={v.id}>{v.name} ({v.status})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Requisition ID (optional)</label>
            <input placeholder="Requisition ID" value={form.requisitionId} onChange={(e) => setForm({ ...form, requisitionId: e.target.value })} className="border rounded px-3 py-2 text-sm w-full" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Currency</label>
            <input placeholder="Currency" value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })} className="border rounded px-3 py-2 text-sm w-full" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Expected Delivery Date</label>
            <input type="date" value={form.expectedDeliveryDate} onChange={(e) => setForm({ ...form, expectedDeliveryDate: e.target.value })} className="border rounded px-3 py-2 text-sm w-full" />
          </div>
        </div>

        <h3 className="text-sm font-semibold text-gray-700 mb-2">Line Items</h3>
        {lines.map((line, i) => (
          <div key={i} className="grid grid-cols-5 gap-2 mb-2">
            <select value={line.categoryId} onChange={(e) => updateLine(i, "categoryId", e.target.value)} className="border rounded px-2 py-1.5 text-sm">
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>{c.label}</option>
              ))}
            </select>
            <input placeholder="Description" value={line.description} onChange={(e) => updateLine(i, "description", e.target.value)} className="border rounded px-2 py-1.5 text-sm" />
            <input placeholder="Qty Ordered" type="number" value={line.quantityOrdered} onChange={(e) => updateLine(i, "quantityOrdered", e.target.value)} className="border rounded px-2 py-1.5 text-sm" />
            <input placeholder="Unit Price" type="number" step="0.01" value={line.unitPrice} onChange={(e) => updateLine(i, "unitPrice", e.target.value)} className="border rounded px-2 py-1.5 text-sm" />
            <button onClick={() => removeLine(i)} className="text-red-500 text-sm hover:text-red-700">Remove</button>
          </div>
        ))}
        <button onClick={addLine} className="text-blue-600 text-sm hover:text-blue-800 mb-4">+ Add Line</button>
        <br />
        <button onClick={createPO} className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700">Create PO</button>
        <JsonResult label="Create PO Response" data={createResult} error={createError} />
      </div>

      {/* Issue PO */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Issue Purchase Order</h2>
        <div className="flex gap-4 items-end">
          <input placeholder="PO ID" value={issueId} onChange={(e) => setIssueId(e.target.value)} className="border rounded px-3 py-2 text-sm flex-1" />
          <button onClick={issuePO} className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700">Issue PO</button>
        </div>
        <JsonResult label="Issue PO Response" data={issueResult} error={issueError} />
      </div>
    </div>
  );
}
