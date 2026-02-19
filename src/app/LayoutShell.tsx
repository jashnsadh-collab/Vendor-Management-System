"use client";

import { usePathname } from "next/navigation";
import { AuthProvider } from "@/lib/auth";
import Sidebar from "@/components/Sidebar";

export default function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLogin = pathname === "/login";

  return (
    <AuthProvider>
      {isLogin ? (
        children
      ) : (
        <div className="flex min-h-screen bg-gray-50">
          <Sidebar />
          <main className="flex-1 ml-64 p-8">{children}</main>
        </div>
      )}
    </AuthProvider>
  );
}
