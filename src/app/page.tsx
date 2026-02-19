"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import PageHeader from "@/components/PageHeader";
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  BarChart, Bar,
} from "recharts";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#14b8a6", "#f97316"];
import { COMPANY_ID } from "@/lib/seeds";

export default function DashboardPage() {
  const { token } = useAuth();
  const [spendByCategory, setSpendByCategory] = useState<Array<{ name: string; value: number }>>([]);
  const [monthlyTrend, setMonthlyTrend] = useState<Array<{ month: string; amount: number }>>([]);
  const [poStatus, setPoStatus] = useState<Array<{ status: string; count: number }>>([]);
  const [invoiceAging, setInvoiceAging] = useState<Array<{ bucket: string; count: number }>>([]);
  const [budgetUtil, setBudgetUtil] = useState<Array<{ name: string; utilized: number; allocated: number }>>([]);
  const [vendorPerf, setVendorPerf] = useState<Array<{ vendor: string; onTimeRate: number; qualityScore: number; totalOrders: number }>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;

    async function load() {
      try {
        const [cat, trend, po, aging, budget, vendor] = await Promise.all([
          api.get(`/analytics/spend-by-category?companyId=${COMPANY_ID}`).catch(() => []),
          api.get(`/analytics/monthly-trend?companyId=${COMPANY_ID}`).catch(() => []),
          api.get(`/analytics/po-status?companyId=${COMPANY_ID}`).catch(() => []),
          api.get(`/analytics/invoice-aging?companyId=${COMPANY_ID}`).catch(() => []),
          api.get(`/analytics/budget-utilization?companyId=${COMPANY_ID}`).catch(() => []),
          api.get(`/analytics/vendor-performance?companyId=${COMPANY_ID}`).catch(() => []),
        ]);
        setSpendByCategory(cat as typeof spendByCategory);
        setMonthlyTrend(trend as typeof monthlyTrend);
        setPoStatus(po as typeof poStatus);
        setInvoiceAging(aging as typeof invoiceAging);
        setBudgetUtil(budget as typeof budgetUtil);
        setVendorPerf(vendor as typeof vendorPerf);
      } catch {
        // analytics may not all be available
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [token]);

  if (loading) {
    return <div className="text-gray-500">Loading dashboard...</div>;
  }

  return (
    <div>
      <PageHeader title="Dashboard" description="Procurement analytics overview" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Spend by Category */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Spend by Category</h3>
          {spendByCategory.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={spendByCategory} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}>
                  {spendByCategory.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-sm text-gray-400">No data available</p>
          )}
        </div>

        {/* Monthly Spend Trend */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Monthly Spend Trend</h3>
          {monthlyTrend.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line type="monotone" dataKey="amount" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-sm text-gray-400">No data available</p>
          )}
        </div>

        {/* PO Status Distribution */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">PO Status Distribution</h3>
          {poStatus.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={poStatus}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="status" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-sm text-gray-400">No data available</p>
          )}
        </div>

        {/* Invoice Aging */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Invoice Aging Buckets</h3>
          {invoiceAging.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={invoiceAging}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="bucket" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#f59e0b" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-sm text-gray-400">No data available</p>
          )}
        </div>

        {/* Budget Utilization */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Budget Utilization</h3>
          {budgetUtil.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={budgetUtil}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="utilized" fill="#10b981" name="Utilized" />
                <Bar dataKey="allocated" fill="#e5e7eb" name="Allocated" />
                <Legend />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-sm text-gray-400">No data available</p>
          )}
        </div>

        {/* Vendor Performance */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Vendor Performance</h3>
          {vendorPerf.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500 border-b">
                    <th className="pb-2">Vendor</th>
                    <th className="pb-2">On-Time %</th>
                    <th className="pb-2">Quality</th>
                    <th className="pb-2">Orders</th>
                  </tr>
                </thead>
                <tbody>
                  {vendorPerf.map((v, i) => (
                    <tr key={i} className="border-b last:border-0">
                      <td className="py-2">{v.vendor}</td>
                      <td className="py-2">{v.onTimeRate}%</td>
                      <td className="py-2">{v.qualityScore}</td>
                      <td className="py-2">{v.totalOrders}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-gray-400">No data available</p>
          )}
        </div>
      </div>
    </div>
  );
}
