"use client";

import AuthGuard from "@/components/auth-guard";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { $session, $username, clearSession } from "@/lib/session-store";
import { useStore } from "@nanostores/react";
import { Hexagon, LogOut, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";
import * as jose from "jose";
import ClientOnly from "@/app/(authenticated)/components/client-only";
import { api } from "@/lib/api";

export default function AuthenticatedLayout({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const session = useStore($session);
  const username = useStore($username);

  // validate token
  useEffect(() => {
    (async () => {
      var { response } = await api.GET("/validateToken");
      if (response.status !== 200) logout();
    })();
  }, []);

  // update username
  useEffect(() => {
    (async () => {
      if (session && !username) {
        const { sub } = jose.decodeJwt(session);
        var { data, error } = await api.GET("/getUsername/{id}", {
          params: { path: { id: sub! } },
          parseAs: "text",
        });
        if (error !== undefined) throw error;
        $username.set(data!);
      }
    })();
  }, [session, username]);

  const logout = () => {
    clearSession();
    router.push("/auth");
  };

  return (
    <ClientOnly>
      <AuthGuard>
        <div className="flex min-h-screen flex-col">
          <nav className="flex items-center justify-between border-b px-4 py-2">
            <Link href="/">
              <Hexagon />
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="cursor-pointer">
                  <AvatarFallback>
                    <User className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {username && (
                  <>
                    <DropdownMenuLabel>{username}</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                  </>
                )}
                <DropdownMenuItem onClick={logout}>
                  <LogOut />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
          <main className="flex-1">{children}</main>
        </div>
      </AuthGuard>
    </ClientOnly>
  );
}
