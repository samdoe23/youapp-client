"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api } from "@/lib/api";
import { initChat } from "@/lib/chat-store";
import { ReactNode, useState } from "react";
import { useForm } from "react-hook-form";

type FormFields = { username: string };
export default function NewChatDialog({ children }: { children: ReactNode }) {
  const { register, handleSubmit } = useForm<FormFields>();
  const [error, setError] = useState<ReactNode>();
  const submitHandler = async ({ username }: FormFields) => {
    var { data, error, response } = await api.GET("/getId/{username}", {
      params: { path: { username } },
      parseAs: "text",
    });
    if (error !== undefined) {
      if (response.status === 404) setError("user not found");
      else throw error;
    }
    await initChat(data!);
    setOpen(false);
  };
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogTitle>Create chat</DialogTitle>
        <form
          onSubmit={handleSubmit(submitHandler)}
          className="flex flex-col gap-2"
        >
          <Label htmlFor="username">Recepient username</Label>
          <Input placeholder="Enter username" {...register("username")} />
          {error !== undefined && (
            <span className="text-sm text-destructive">{error}</span>
          )}
          <Button>Start chat</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
