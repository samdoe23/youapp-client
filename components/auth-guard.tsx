"use client";

import { $session } from "@/lib/session-store";
import { useStore } from "@nanostores/react";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";

interface AuthGuardProps {
  children: ReactNode;
  redirectTo?: string;
}

export default function AuthGuard({
  children,
  redirectTo = "/auth",
}: AuthGuardProps) {
  const session = useStore($session);
  const router = useRouter();

  useEffect(() => {
    if (!session) {
      router.push(redirectTo);
    }
  }, [session, router, redirectTo]);

  if (!session) {
    return null;
  }

  return <>{children}</>;
}
