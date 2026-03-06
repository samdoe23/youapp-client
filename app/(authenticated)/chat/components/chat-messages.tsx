"use client";

import { getUsername } from "@/lib/api";
import { $chat } from "@/lib/chat-store";
import { useStore } from "@nanostores/react";
import { ReactNode, useEffect, useState } from "react";

export default function ChatMessages() {
  const ctx = useStore($chat);
  let usernameMap: Record<string, string> = {};
  const [messages, setMessages] = useState<ReactNode[]>([]);

  const updateUsernameMap = async () => {
    if (!ctx.ready) return;
    const lastMessageUserId = ctx.messages[ctx.messages.length - 1].by;
    if (usernameMap[lastMessageUserId] !== undefined) return;
    const lastMessageUsername = await getUsername(lastMessageUserId);
    usernameMap[lastMessageUserId] = lastMessageUsername;
  };

  useEffect(() => {
    (async () => {
      if (!ctx.ready) return;
      await updateUsernameMap();
      const lastMessage = ctx.messages[ctx.messages.length - 1];

      setMessages([
        ...messages,
        <span key={Math.random()}>
          <span className="text-muted-foreground">
            {usernameMap[lastMessage.by]}
          </span>
          : {lastMessage.message}
        </span>,
      ]);
    })();
  }, [ctx.messages]);

  useEffect(() => {
    setMessages([]);
    if (ctx.ready)
      setMessages([
        <span className="text-muted-foreground" key={Math.random()}>
          connected
        </span>,
      ]);
  }, [ctx.recepientId, ctx.ready]);

  return (
    <div className="flex h-72 flex-col rounded border p-2">{messages}</div>
  );
}
