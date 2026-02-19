"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import PageHeader from "@/components/PageHeader";
import StatusBadge from "@/components/StatusBadge";
import JsonResult from "@/components/JsonResult";

export default function VendorsPage() {
  // Create Vendor
  const [vendorForm, setVendorForm] = useState({ legalName: "", displayName: "", taxId: "", paymentTermsDays: "30" });
  const [vendorResult, setVendorResult] = useState<unknown>(null);
  const [vendorError, setVendorError] = useState(false);

  // Add Document
  const [docForm, setDocForm] = useState({ vendorId: "", documentType: "TAX_CERTIFICATE", documentRef: "" });
  const [docResult, setDocResult] = useState<unknown>(null);
  const [docError, setDocError] = useState(false);

  // Submit Onboarding
  const [onboardId, setOnboardId] = useState("");
  const [onboardResult, setOnboardResult] = useState<unknown>(null);
  const [onboardError, setOnboardError] = useState(false);

  const createVendor = async () => {
    try {
      setVendorError(false);
      const res = await api.post("/vendors", {
        ...vendorForm,
        paymentTermsDays: parseInt(vendorForm.paymentTermsDays),
      });
      setVendorResult(res);
    } catch (e) {
      setVendorResult(e);
      setVendorError(true);
    }
  };

  const addDocument = async () => {
    try {
      setDocError(false);
      const res = await api.post(`/vendors/${docForm.vendorId}/documents`, {
        documentType: docForm.documentType,
        documentRef: docForm.documentRef,
      });
      setDocResult(res);
    } catch (e) {
      setDocResult(e);
      setDocError(true);
    }
  };

  const submitOnboarding = async () => {
    try {
      setOnboardError(false);
      const res = await api.post(`/vendors/${onboardId}/submit`);
      setOnboardResult(res);
    } catch (e) {
      setOnboardResult(e);
      setOnboardError(true);
    }
  };

  return (
    <div>
      <PageHeader title="Vendor Management" description="Create vendors, add documents, and submit for onboarding" />

      {/* Section 1: Create Vendor */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Create Vendor</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input placeholder="Legal Name" value={vendorForm.legalName} onChange={(e) => setVendorForm({ ...vendorForm, legalName: e.target.value })} className="border rounded px-3 py-2 text-sm" />
          <input placeholder="Display Name" value={vendorForm.displayName} onChange={(e) => setVendorForm({ ...vendorForm, displayName: e.target.value })} className="border rounded px-3 py-2 text-sm" />
          <input placeholder="Tax ID" value={vendorForm.taxId} onChange={(e) => setVendorForm({ ...vendorForm, taxId: e.target.value })} className="border rounded px-3 py-2 text-sm" />
          <input placeholder="Payment Terms (days)" type="number" value={vendorForm.paymentTermsDays} onChange={(e) => setVendorForm({ ...vendorForm, paymentTermsDays: e.target.value })} className="border rounded px-3 py-2 text-sm" />
        </div>
        <button onClick={createVendor} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700">Create Vendor</button>
        <JsonResult label="Create Vendor Response" data={vendorResult} error={vendorError} />
      </div>

      {/* Section 2: Add Document */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Add Vendor Document</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input placeholder="Vendor ID" value={docForm.vendorId} onChange={(e) => setDocForm({ ...docForm, vendorId: e.target.value })} className="border rounded px-3 py-2 text-sm" />
          <select value={docForm.documentType} onChange={(e) => setDocForm({ ...docForm, documentType: e.target.value })} className="border rounded px-3 py-2 text-sm">
            <option value="TAX_CERTIFICATE">TAX_CERTIFICATE</option>
            <option value="BUSINESS_LICENSE">BUSINESS_LICENSE</option>
            <option value="INSURANCE_CERT">INSURANCE_CERT</option>
            <option value="BANK_DETAILS">BANK_DETAILS</option>
            <option value="W9_FORM">W9_FORM</option>
          </select>
          <input placeholder="Document Reference" value={docForm.documentRef} onChange={(e) => setDocForm({ ...docForm, documentRef: e.target.value })} className="border rounded px-3 py-2 text-sm" />
        </div>
        <button onClick={addDocument} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700">Add Document</button>
        <JsonResult label="Add Document Response" data={docResult} error={docError} />
      </div>

      {/* Section 3: Submit Onboarding */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Submit Onboarding</h2>
        <div className="flex gap-4 items-end">
          <input placeholder="Vendor ID" value={onboardId} onChange={(e) => setOnboardId(e.target.value)} className="border rounded px-3 py-2 text-sm flex-1" />
          <button onClick={submitOnboarding} className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700">Submit</button>
        </div>
        {onboardResult && !onboardError && (onboardResult as Record<string, unknown>).ruleOutcome ? (
          <div className="mt-3">
            <StatusBadge status={((onboardResult as Record<string, unknown>).ruleOutcome as Record<string, string>).outcome} />
          </div>
        ) : null}
        <JsonResult label="Onboarding Response" data={onboardResult} error={onboardError} />
      </div>
    </div>
  );
}
