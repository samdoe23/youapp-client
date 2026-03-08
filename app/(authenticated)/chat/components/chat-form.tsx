"use client";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { api } from "@/lib/api";
import { $chat } from "@/lib/chat-store";
import { cn } from "@/lib/utils";
import { useStore } from "@nanostores/react";
import { ComponentProps } from "react";
import { useForm } from "react-hook-form";

type FormFields = { message: string };

export default function ChatForm({
  className,
  ...props
}: ComponentProps<"form">) {
  const chat = useStore($chat);
  const { register, handleSubmit, setValue } = useForm<FormFields>();
  const submitHandler = async (f: FormFields) => {
    var { error } = await api.POST("/sendMessage", {
      body: { content: f.message, to: chat.recepientId },
    });
    if (error !== undefined) throw error;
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
