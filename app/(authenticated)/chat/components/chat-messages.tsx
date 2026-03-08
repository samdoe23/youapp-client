"use client";

import Message from "@/app/(authenticated)/chat/components/message";
import { api } from "@/lib/api";
import { $chat } from "@/lib/chat-store";
import { useStore } from "@nanostores/react";
import { ReactNode, useEffect, useRef, useState } from "react";

export default function ChatMessages() {
  const ctx = useStore($chat);
  let usernameMap: Record<string, string> = {};
  const [messages, setMessages] = useState<ReactNode[]>([]);
  const mainDiv = useRef<HTMLDivElement>(null);

  const updateUsernameMap = async (id: string) => {
    if (!ctx.ready) return;
    if (usernameMap[id] !== undefined) return;
    var { data, error } = await api.GET("/getUsername/{id}", {
      params: { path: { id } },
      parseAs: "text",
    });
    if (error !== undefined) throw error;
    usernameMap[id] = data!;
  };

  const fetchUsernames = async (userIds: string[]) => {
    for (const id of userIds) await updateUsernameMap(id);
  };

  const scrollToBottom = () => {
    if (mainDiv.current === null) return;
    const d = mainDiv.current!;
    d.scrollTop = d.scrollHeight;
  };

  useEffect(() => {
    (async () => {
      if (!ctx.ready || ctx.messages.length < 1) return;

      const lastMessage = ctx.messages[ctx.messages.length - 1];

      await fetchUsernames([lastMessage.by]);

      setMessages([
        ...messages,
        <Message
          key={Math.random()}
          by={usernameMap[lastMessage.by]}
          timestamp={lastMessage.timestamp}
        >
          {lastMessage.content}
        </Message>,
      ]);
    })();
  }, [ctx.messages]);

  useEffect(() => {
    (async () => {
      setMessages([]);

      if (!ctx.ready) return;

      var { data, error } = await api.GET("/viewMessages/{from}", {
        params: { path: { from: ctx.recepientId } },
      });

      if (error !== undefined) throw error;

      const oldMessages = data!;

      await fetchUsernames(oldMessages.map((m) => m.by));

      setMessages([
        oldMessages?.map((m) => (
          <Message
            key={Math.random()}
            by={usernameMap[m.by]}
            timestamp={m.timestamp}
          >
            {m.content}
          </Message>
        )),
        <span className="text-muted-foreground" key={Math.random()}>
          connected
        </span>,
      ]);
    })();
  }, [ctx.recepientId, ctx.ready]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div
      ref={mainDiv}
      className="flex h-72 flex-col overflow-y-scroll rounded border p-2"
    >
      {messages}
    </div>
  );
}
