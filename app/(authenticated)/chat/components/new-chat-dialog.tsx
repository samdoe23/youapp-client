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
import { getId } from "@/lib/api";
import { initChat } from "@/lib/chat-store";
import { ReactNode, useState } from "react";
import { useForm } from "react-hook-form";

type FormFields = { username: string };
export default function NewChatDialog({ children }: { children: ReactNode }) {
  const { register, handleSubmit } = useForm<FormFields>();
  const submitHandler = async ({ username }: FormFields) => {
    const id = await getId(username);
    await initChat(id);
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
          <Button>Start chat</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
