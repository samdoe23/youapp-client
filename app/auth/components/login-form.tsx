"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { $session } from "@/lib/session-store";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { ComponentProps, useState } from "react";
import { useForm } from "react-hook-form";

interface LoginFormData {
  identifier: string;
  password: string;
}

export default function LoginForm({
  className,
  ...props
}: ComponentProps<"form">) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit } = useForm<LoginFormData>();

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);
    setError(null);
    try {
      const isEmail = data.identifier.includes("@");
      const body: { password: string; username?: string; email?: string } = {
        password: data.password,
      };
      if (isEmail) {
        body.email = data.identifier;
      } else {
        body.username = data.identifier;
      }

      const res = await fetch(
        new URL("login", process.env.NEXT_PUBLIC_API_URL!),
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        },
      );

      if (!res.ok) {
        const err = await res.json();
        setError(err.message || "Login failed");
        return;
      }

      const token = await res.text();
      $session.set(token);
      router.replace("/");
    } catch {
      setError("An error occurred. Please try again.");
      return;
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn(className, "space-y-4")}
      {...props}
    >
      <div className="space-y-2">
        <Label htmlFor="login-identifier">Email or Username</Label>
        <Input
          id="login-identifier"
          type="text"
          placeholder="email@example.com or username"
          {...register("identifier", { required: true })}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="login-password">Password</Label>
        <Input
          id="login-password"
          type="password"
          placeholder="Password"
          {...register("password", { required: true })}
        />
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button type="submit" disabled={loading} className="w-full">
        {loading ? "Logging in..." : "Login"}
      </Button>
    </form>
  );
}
