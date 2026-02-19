"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { VENDORS } from "@/lib/seeds";
import PageHeader from "@/components/PageHeader";
import StatusBadge from "@/components/StatusBadge";
import JsonResult from "@/components/JsonResult";

interface InvLineForm {
  description: string;
  quantity: string;
  unitPrice: string;
  poLineId: string;
}

const emptyLine = (): InvLineForm => ({ description: "", quantity: "1", unitPrice: "", poLineId: "" });

export default function InvoicesPage() {
  const [form, setForm] = useState({
    vendorId: VENDORS[0].id, poId: "", invoiceNumber: "", invoiceDate: "", dueDate: "",
    currency: "USD", subtotalAmount: "", taxAmount: "0",
  });
  const [lines, setLines] = useState<InvLineForm[]>([emptyLine()]);
  const [createResult, setCreateResult] = useState<unknown>(null);
  const [createError, setCreateError] = useState(false);

  const [matchId, setMatchId] = useState("");
  const [matchResult, setMatchResult] = useState<unknown>(null);
  const [matchError, setMatchError] = useState(false);

  const addLine = () => setLines([...lines, emptyLine()]);
  const removeLine = (i: number) => setLines(lines.filter((_, idx) => idx !== i));
  const updateLine = (i: number, field: keyof InvLineForm, value: string) => {
    const updated = [...lines];
    updated[i] = { ...updated[i], [field]: value };
    setLines(updated);
  };

  const createInvoice = async () => {
    try {
      setCreateError(false);
      const subtotal = parseFloat(form.subtotalAmount) || 0;
      const tax = parseFloat(form.taxAmount) || 0;
      const res = await api.post("/invoices", {
        vendorId: form.vendorId,
        poId: form.poId || null,
        invoiceNumber: form.invoiceNumber,
        invoiceDate: form.invoiceDate,
        dueDate: form.dueDate,
        currency: form.currency,
        amountSubtotal: subtotal,
        amountTax: tax,
        amountTotal: subtotal + tax,
        lines: lines.map((l) => {
          const qty = parseInt(l.quantity) || 0;
          const price = parseFloat(l.unitPrice) || 0;
          const lineTotal = qty * price;
          return {
            description: l.description,
            quantityInvoiced: qty,
            unitPrice: price,
            poLineId: l.poLineId || null,
            lineSubtotal: lineTotal,
            lineTax: 0,
            lineTotal: lineTotal,
          };
        }),
      });
      setCreateResult(res);
    } catch (e) {
      setCreateResult(e);
      setCreateError(true);
    }
  };

  const runMatch = async () => {
    try {
      setMatchError(false);
      const res = await api.post(`/invoices/${matchId}/match`);
      setMatchResult(res);
    } catch (e) {
      setMatchResult(e);
      setMatchError(true);
    }
  };

  return (
    <div>
      <PageHeader title="Invoices" description="Create invoices and run 3-way matching" />

      {/* Create Invoice */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Create Invoice</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <select value={form.vendorId} onChange={(e) => setForm({ ...form, vendorId: e.target.value })} className="border rounded px-3 py-2 text-sm">
              {VENDORS.map((v) => (
                <option key={v.id} value={v.id}>{v.name}</option>
              ))}
            </select>
          <input placeholder="PO ID (optional)" value={form.poId} onChange={(e) => setForm({ ...form, poId: e.target.value })} className="border rounded px-3 py-2 text-sm" />
          <input placeholder="Invoice Number" value={form.invoiceNumber} onChange={(e) => setForm({ ...form, invoiceNumber: e.target.value })} className="border rounded px-3 py-2 text-sm" />
          <input placeholder="Invoice Date" type="date" value={form.invoiceDate} onChange={(e) => setForm({ ...form, invoiceDate: e.target.value })} className="border rounded px-3 py-2 text-sm" />
          <input placeholder="Due Date" type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} className="border rounded px-3 py-2 text-sm" />
          <input placeholder="Currency" value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })} className="border rounded px-3 py-2 text-sm" />
          <input placeholder="Subtotal Amount" type="number" step="0.01" value={form.subtotalAmount} onChange={(e) => setForm({ ...form, subtotalAmount: e.target.value })} className="border rounded px-3 py-2 text-sm" />
          <input placeholder="Tax Amount" type="number" step="0.01" value={form.taxAmount} onChange={(e) => setForm({ ...form, taxAmount: e.target.value })} className="border rounded px-3 py-2 text-sm" />
        </div>

        <h3 className="text-sm font-semibold text-gray-700 mb-2">Invoice Lines</h3>
        {lines.map((line, i) => (
          <div key={i} className="grid grid-cols-5 gap-2 mb-2">
            <input placeholder="Description" value={line.description} onChange={(e) => updateLine(i, "description", e.target.value)} className="border rounded px-2 py-1.5 text-sm" />
            <input placeholder="Qty" type="number" value={line.quantity} onChange={(e) => updateLine(i, "quantity", e.target.value)} className="border rounded px-2 py-1.5 text-sm" />
            <input placeholder="Unit Price" type="number" step="0.01" value={line.unitPrice} onChange={(e) => updateLine(i, "unitPrice", e.target.value)} className="border rounded px-2 py-1.5 text-sm" />
            <input placeholder="PO Line ID (optional)" value={line.poLineId} onChange={(e) => updateLine(i, "poLineId", e.target.value)} className="border rounded px-2 py-1.5 text-sm" />
            <button onClick={() => removeLine(i)} className="text-red-500 text-sm hover:text-red-700">Remove</button>
          </div>
        ))}
        <button onClick={addLine} className="text-blue-600 text-sm hover:text-blue-800 mb-4">+ Add Line</button>
        <br />
        <button onClick={createInvoice} className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700">Create Invoice</button>
        <JsonResult label="Create Invoice Response" data={createResult} error={createError} />
      </div>

      {/* Run Match */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Run 3-Way Match</h2>
        <div className="flex gap-4 items-end">
          <input placeholder="Invoice ID" value={matchId} onChange={(e) => setMatchId(e.target.value)} className="border rounded px-3 py-2 text-sm flex-1" />
          <button onClick={runMatch} className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700">Run Match</button>
        </div>
        {matchResult && !matchError && (matchResult as Record<string, unknown>).ruleOutcome ? (
          <div className="mt-3">
            <StatusBadge status={((matchResult as Record<string, unknown>).ruleOutcome as Record<string, string>).outcome} />
          </div>
        ) : null}
        <JsonResult label="Match Response" data={matchResult} error={matchError} />
      </div>
    </div>
  );
}
