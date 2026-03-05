"use client";

import { getUsername } from "@/lib/api";
import { $chat } from "@/lib/chat-store";
import { useStore } from "@nanostores/react";
import { map } from "nanostores";
import { useEffect } from "react";

const $usernameMap = map<Record<string, string>>({});

export default function ChatMessages() {
  const ctx = useStore($chat);
  const usernameMap = useStore($usernameMap);

  const updateUsernameMap = async () => {
    if (!ctx.ready) return;
    const lastMessageUserId = ctx.messages[ctx.messages.length - 1].by;
    if (usernameMap[lastMessageUserId] !== undefined) return;
    const lastMessageUsername = await getUsername(lastMessageUserId);
    $usernameMap.setKey(lastMessageUserId, lastMessageUsername);
  };

  useEffect(() => {
    updateUsernameMap();
  }, [ctx.messages]);

  return (
    <div className="flex h-72 flex-col rounded border p-2">
      {ctx.messages?.map((msg) => (
        <span key={Math.random()}>
          <span className="text-muted-foreground">{usernameMap[msg.by]}</span>:{" "}
          {msg.message}
        </span>
      ))}
    </div>
  );
}
