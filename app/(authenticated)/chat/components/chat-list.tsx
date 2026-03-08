"use client";

import NewChatDialog from "@/app/(authenticated)/chat/components/new-chat-dialog";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { paths } from "@/lib/api-schema";
import { $chat, initChat } from "@/lib/chat-store";
import { $session } from "@/lib/session-store";
import { cn } from "@/lib/utils";
import { useStore } from "@nanostores/react";
import { Plus, User } from "lucide-react";
import { ComponentProps, useEffect, useState } from "react";

type Room = { id: string; participants: { id: string; username: string }[] };

async function transformDto(
  dto: paths["/viewRooms"]["get"]["responses"]["200"]["content"]["application/json"][number],
): Promise<Room> {
  const participants = await Promise.all(
    dto.participants.map(async (id) => {
      const { data } = await api.GET("/getUsername/{id}", {
        params: { path: { id } },
        parseAs: "text",
      });

      return {
        id,
        username: data!,
      };
    }),
  );

  return { id: dto.id, participants };
}

export default function ChatList({
  className,
  ...props
}: ComponentProps<"ul">) {
  const sess = useStore($session);
  if (sess === undefined) return null;
  const chat = useStore($chat);

  const [rooms, setRooms] = useState<Room[]>([]);

  useEffect(() => {
    (async () => {
      var { data, error } = await api.GET("/viewRooms");
      if (error !== undefined) throw error;
      const rooms = await Promise.all(data!.map(transformDto));
      setRooms(rooms);
    })();
  }, [chat]);

  return (
    <ul
      className={cn(className, "flex w-72 flex-col gap-2 rounded border p-2")}
      {...props}
    >
      <li className="text-bold border-b px-4 py-2">Chats</li>
      {rooms.map((r) => (
        <Button
          key={Math.random()}
          asChild
          variant={
            chat.recepientId === r.participants[0].id ? "default" : "ghost"
          }
          className="justify-start"
          onClick={() => {
            initChat(r.participants[0].id);
          }}
        >
          <li>
            <User />
            {r.participants.map((r) => r.username).join(", ")}
          </li>
        </Button>
      ))}
      <NewChatDialog>
        <Button variant="ghost" className="justify-start">
          <Plus />
          New chat
        </Button>
      </NewChatDialog>
    </ul>
  );
}
