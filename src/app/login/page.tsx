"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { COMPANY_ID, USERS } from "@/lib/seeds";

export default function LoginPage() {
  const [selected, setSelected] = useState("");
  const { login } = useAuth();

  const handleLogin = async () => {
    const user = USERS.find((u) => u.id === selected);
    if (user) {
      await login(user.id, COMPANY_ID, user.name, user.role);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">P2P Procurement System</h1>
        <p className="text-sm text-gray-500 mb-6">Select a user to log in</p>

        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Choose a user...</option>
          {USERS.map((u) => (
            <option key={u.id} value={u.id}>
              {u.name} — {u.role}
            </option>
          ))}
        </select>

        <button
          onClick={handleLogin}
          disabled={!selected}
          className="w-full bg-blue-600 text-white py-2 rounded-md text-sm font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          Log In
        </button>
      </div>
    </div>
  );
}
