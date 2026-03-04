"use client";

import AuthGuard from "@/components/auth-guard";
import { Button } from "@/components/ui/button";
import { $session, clearSession } from "@/lib/session-store";
import { useStore } from "@nanostores/react";
import { Hexagon, LogOut } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ReactNode } from "react";

export default function AuthenticatedLayout({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const session = useStore($session);

  const handleLogout = () => {
    clearSession();
    router.push("/auth");
  };

  return (
    <AuthGuard>
      <div className="flex min-h-screen flex-col">
        <nav className="flex items-center justify-between border-b px-4 py-2">
          <Link href="/">
            <Hexagon />
          </Link>
          {session && (
            <Button onClick={handleLogout} variant="destructive">
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          )}
        </nav>
        <main className="flex-1">{children}</main>
      </div>
    </AuthGuard>
  );
}
