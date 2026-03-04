"use client";

import { $chat } from "@/lib/chat-store";
import { useStore } from "@nanostores/react";

export default function ChatMessages() {
  const ctx = useStore($chat);

  return (
    <div className="flex h-72 flex-col rounded border p-2">
      {ctx.messages?.map((msg) => (
        <span key={Math.random()}>
          <span className="text-muted-foreground">{msg.by}</span>: {msg.message}
        </span>
      ))}
    </div>
  );
}
