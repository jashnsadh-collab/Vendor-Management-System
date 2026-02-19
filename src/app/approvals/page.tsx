"use client";

import { useState, useEffect, useCallback } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import PageHeader from "@/components/PageHeader";
import StatusBadge from "@/components/StatusBadge";
import JsonResult from "@/components/JsonResult";
import { ApprovalTask } from "@/lib/types";

export default function ApprovalsPage() {
  const { token } = useAuth();
  const [tasks, setTasks] = useState<ApprovalTask[]>([]);
  const [loading, setLoading] = useState(true);

  const [decisionForm, setDecisionForm] = useState({ taskId: "", decision: "APPROVE", reason: "" });
  const [decisionResult, setDecisionResult] = useState<unknown>(null);
  const [decisionError, setDecisionError] = useState(false);

  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get("/approvals/tasks?status=PENDING");
      setTasks(Array.isArray(res) ? res : (res as Record<string, unknown>).tasks as ApprovalTask[] || []);
    } catch {
      setTasks([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (token) loadTasks();
  }, [token, loadTasks]);

  const makeDecision = async () => {
    try {
      setDecisionError(false);
      const res = await api.post(`/approvals/tasks/${decisionForm.taskId}/decision`, {
        decision: decisionForm.decision,
        reason: decisionForm.reason,
      });
      setDecisionResult(res);
      loadTasks();
    } catch (e) {
      setDecisionResult(e);
      setDecisionError(true);
    }
  };

  return (
    <div>
      <PageHeader title="Approval Tasks" description="View pending tasks and make approval decisions" />

      {/* Pending Tasks List */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Pending Tasks</h2>
          <button onClick={loadTasks} className="text-blue-600 text-sm hover:text-blue-800">Refresh</button>
        </div>
        {loading ? (
          <p className="text-sm text-gray-400">Loading...</p>
        ) : tasks.length === 0 ? (
          <p className="text-sm text-gray-400">No pending tasks</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="pb-2 pr-4">Task ID</th>
                  <th className="pb-2 pr-4">Entity Type</th>
                  <th className="pb-2 pr-4">Entity ID</th>
                  <th className="pb-2 pr-4">Required Role</th>
                  <th className="pb-2 pr-4">Status</th>
                  <th className="pb-2">SLA Due</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((t) => (
                  <tr key={t.id} className="border-b last:border-0">
                    <td className="py-2 pr-4 font-mono text-xs">{t.id.slice(0, 8)}...</td>
                    <td className="py-2 pr-4">{t.entityType}</td>
                    <td className="py-2 pr-4 font-mono text-xs">{t.entityId.slice(0, 8)}...</td>
                    <td className="py-2 pr-4">{t.requiredRole}</td>
                    <td className="py-2 pr-4"><StatusBadge status={t.status} /></td>
                    <td className="py-2 text-xs">{new Date(t.slaDueAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Make Decision */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Make Decision</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input placeholder="Task ID" value={decisionForm.taskId} onChange={(e) => setDecisionForm({ ...decisionForm, taskId: e.target.value })} className="border rounded px-3 py-2 text-sm" />
          <select value={decisionForm.decision} onChange={(e) => setDecisionForm({ ...decisionForm, decision: e.target.value })} className="border rounded px-3 py-2 text-sm">
            <option value="APPROVE">APPROVE</option>
            <option value="REJECT">REJECT</option>
            <option value="ESCALATE">ESCALATE</option>
          </select>
          <input placeholder="Reason" value={decisionForm.reason} onChange={(e) => setDecisionForm({ ...decisionForm, reason: e.target.value })} className="border rounded px-3 py-2 text-sm" />
        </div>
        <button onClick={makeDecision} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700">Submit Decision</button>
        <JsonResult label="Decision Response" data={decisionResult} error={decisionError} />
      </div>
    </div>
  );
}
