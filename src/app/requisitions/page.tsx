"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { COST_CENTER_ID, CATEGORIES, VENDORS } from "@/lib/seeds";
import PageHeader from "@/components/PageHeader";
import StatusBadge from "@/components/StatusBadge";
import JsonResult from "@/components/JsonResult";

interface ReqLine {
  categoryId: string;
  description: string;
  quantity: string;
  unitPrice: string;
  vendorId: string;
}

const emptyLine = (): ReqLine => ({ categoryId: CATEGORIES[0].id, description: "", quantity: "1", unitPrice: "", vendorId: "" });

export default function RequisitionsPage() {
  const [form, setForm] = useState({ costCenterId: COST_CENTER_ID, currency: "USD", neededByDate: "", justification: "" });
  const [lines, setLines] = useState<ReqLine[]>([emptyLine()]);
  const [createResult, setCreateResult] = useState<unknown>(null);
  const [createError, setCreateError] = useState(false);

  const [submitId, setSubmitId] = useState("");
  const [submitResult, setSubmitResult] = useState<unknown>(null);
  const [submitError, setSubmitError] = useState(false);

  const addLine = () => setLines([...lines, emptyLine()]);
  const removeLine = (i: number) => setLines(lines.filter((_, idx) => idx !== i));
  const updateLine = (i: number, field: keyof ReqLine, value: string) => {
    const updated = [...lines];
    updated[i] = { ...updated[i], [field]: value };
    setLines(updated);
  };

  const createRequisition = async () => {
    try {
      setCreateError(false);
      const res = await api.post("/requisitions", {
        ...form,
        lines: lines.map((l) => ({
          categoryId: l.categoryId,
          description: l.description,
          quantity: parseInt(l.quantity),
          unitPrice: parseFloat(l.unitPrice),
          vendorId: l.vendorId || null,
        })),
      });
      setCreateResult(res);
    } catch (e) {
      setCreateResult(e);
      setCreateError(true);
    }
  };

  const submitRequisition = async () => {
    try {
      setSubmitError(false);
      const res = await api.post(`/requisitions/${submitId}/submit`);
      setSubmitResult(res);
    } catch (e) {
      setSubmitResult(e);
      setSubmitError(true);
    }
  };

  return (
    <div>
      <PageHeader title="Requisitions" description="Create and submit purchase requisitions" />

      {/* Create Requisition */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Create Requisition</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Cost Center</label>
            <input value={form.costCenterId} readOnly className="border rounded px-3 py-2 text-sm w-full bg-gray-50" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Currency</label>
            <input placeholder="Currency" value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })} className="border rounded px-3 py-2 text-sm w-full" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Needed By Date</label>
            <input type="date" value={form.neededByDate} onChange={(e) => setForm({ ...form, neededByDate: e.target.value })} className="border rounded px-3 py-2 text-sm w-full" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Justification</label>
            <input placeholder="Justification" value={form.justification} onChange={(e) => setForm({ ...form, justification: e.target.value })} className="border rounded px-3 py-2 text-sm w-full" />
          </div>
        </div>

        <h3 className="text-sm font-semibold text-gray-700 mb-2">Line Items</h3>
        {lines.map((line, i) => (
          <div key={i} className="grid grid-cols-6 gap-2 mb-2">
            <select value={line.categoryId} onChange={(e) => updateLine(i, "categoryId", e.target.value)} className="border rounded px-2 py-1.5 text-sm">
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>{c.label}</option>
              ))}
            </select>
            <input placeholder="Description" value={line.description} onChange={(e) => updateLine(i, "description", e.target.value)} className="border rounded px-2 py-1.5 text-sm" />
            <input placeholder="Qty" type="number" value={line.quantity} onChange={(e) => updateLine(i, "quantity", e.target.value)} className="border rounded px-2 py-1.5 text-sm" />
            <input placeholder="Unit Price" type="number" step="0.01" value={line.unitPrice} onChange={(e) => updateLine(i, "unitPrice", e.target.value)} className="border rounded px-2 py-1.5 text-sm" />
            <select value={line.vendorId} onChange={(e) => updateLine(i, "vendorId", e.target.value)} className="border rounded px-2 py-1.5 text-sm">
              <option value="">No vendor</option>
              {VENDORS.map((v) => (
                <option key={v.id} value={v.id}>{v.name}</option>
              ))}
            </select>
            <button onClick={() => removeLine(i)} className="text-red-500 text-sm hover:text-red-700">Remove</button>
          </div>
        ))}
        <button onClick={addLine} className="text-blue-600 text-sm hover:text-blue-800 mb-4">+ Add Line</button>
        <br />
        <button onClick={createRequisition} className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700">Create Requisition</button>
        <JsonResult label="Create Requisition Response" data={createResult} error={createError} />
      </div>

      {/* Submit Requisition */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Submit Requisition</h2>
        <div className="flex gap-4 items-end">
          <input placeholder="Requisition ID" value={submitId} onChange={(e) => setSubmitId(e.target.value)} className="border rounded px-3 py-2 text-sm flex-1" />
          <button onClick={submitRequisition} className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700">Submit</button>
        </div>
        {submitResult && !submitError && (submitResult as Record<string, unknown>).ruleOutcome ? (
          <div className="mt-3">
            <StatusBadge status={((submitResult as Record<string, unknown>).ruleOutcome as Record<string, string>).outcome} />
          </div>
        ) : null}
        <JsonResult label="Submit Requisition Response" data={submitResult} error={submitError} />
      </div>
    </div>
  );
}
