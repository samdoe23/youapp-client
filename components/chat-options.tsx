"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { $chat } from "@/lib/chat-store";
import { $session } from "@/lib/session-store";
import { cn } from "@/lib/utils";
import { ComponentProps } from "react";
import { useForm } from "react-hook-form";
import { io } from "socket.io-client";

export function ChatOptions({ className, ...props }: ComponentProps<"form">) {
  const { register, handleSubmit } = useForm<{
    session: string;
    recepientId: string;
  }>();

  return (
    <form
      onSubmit={handleSubmit(async ({ recepientId, session }) => {
        $session.set(session);
        $chat.setKey("recepientId", recepientId);
        $chat.setKey(
          "socket",
          io(process.env.NEXT_PUBLIC_API_URL, {
            extraHeaders: {
              "x-access-token": session,
            },
          }),
        );

        const ack: boolean = await $chat
          .get()
          .socket.emitWithAck("messages", { from: recepientId });

        if (ack === false) {
          return;
        }

        $chat.setKey("ready", true);
        $chat.get().socket.on("messages", (msg: Message) => {
          $chat.setKey("messages", [...($chat.get().messages ?? []), msg]);
        });
      })}
      className={cn(className, "flex items-end")}
      {...props}
    >
      <div>
        <Label htmlFor="recepientId">Recepient Id</Label>
        <Input {...register("recepientId")} />
      </div>

      <div>
        <Label htmlFor="session">JWT Session</Label>
        <Input defaultValue={$session.get()} {...register("session")} />
      </div>

      <Button>Connect</Button>
    </form>
  );
}
