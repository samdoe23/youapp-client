"use client";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { $chat } from "@/lib/chat-store";
import { $session } from "@/lib/session-store";
import { cn } from "@/lib/utils";
import { useStore } from "@nanostores/react";
import { ComponentProps } from "react";
import { useForm } from "react-hook-form";

type FormFields = { message: string };

export default function ChatForm({
  className,
  ...props
}: ComponentProps<"form">) {
  const token = useStore($session);
  const chat = useStore($chat);
  const { register, handleSubmit, setValue } = useForm<FormFields>();
  const submitHandler = async (f: FormFields) => {
    await fetch(new URL("sendMessage", process.env.NEXT_PUBLIC_API_URL!), {
      method: "post",
      headers: {
        "content-type": "application/json",
        "x-access-token": token!,
      },
      body: JSON.stringify({
        to: chat.recepientId,
        content: f.message,
      }),
    });
    setValue("message", "");
  };

  return (
    <form
      onSubmit={handleSubmit(submitHandler)}
      className={cn(className, "space-y-2")}
      {...props}
    >
      <Textarea
        autoComplete="off"
        placeholder="Write a message"
        disabled={!chat.ready}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(submitHandler)();
          }
        }}
        {...register("message")}
      />
      <Button disabled={!chat.ready}>Send</Button>
    </form>
  );
}
