"use client";

import { useState } from "react";

interface JsonResultProps {
  label: string;
  data: unknown;
  error?: boolean;
}

export default function JsonResult({ label, data, error }: JsonResultProps) {
  const [collapsed, setCollapsed] = useState(false);

  if (!data) return null;

  return (
    <div className={`mt-4 border rounded-lg overflow-hidden ${error ? "border-red-300" : "border-green-300"}`}>
      <button
        onClick={() => setCollapsed(!collapsed)}
        className={`w-full px-4 py-2 text-left text-sm font-medium flex justify-between items-center ${
          error ? "bg-red-50 text-red-800" : "bg-green-50 text-green-800"
        }`}
      >
        <span>{label}</span>
        <span>{collapsed ? "+" : "-"}</span>
      </button>
      {!collapsed && (
        <pre className="p-4 bg-gray-50 text-xs overflow-x-auto max-h-96 overflow-y-auto">
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </div>
  );
}
