"use client";

import NewChatDialog from "@/app/(authenticated)/chat/components/new-chat-dialog";
import { Button } from "@/components/ui/button";
import { getUsername } from "@/lib/api";
import { $chat, initChat } from "@/lib/chat-store";
import { $session } from "@/lib/session-store";
import { cn } from "@/lib/utils";
import { useStore } from "@nanostores/react";
import { Plus, User } from "lucide-react";
import { ComponentProps, useEffect, useState } from "react";

type RoomsDto = { id: string; participants: string[] };
type Room = { id: string; participants: { id: string; username: string }[] };

async function transformDto(dto: RoomsDto): Promise<Room> {
  const participants = await Promise.all(
    dto.participants.map(async (p) => ({
      id: p,
      username: await getUsername(p),
    })),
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
    fetch(new URL("viewRooms", process.env.NEXT_PUBLIC_API_URL!), {
      headers: {
        "content-type": "application/json",
        "x-access-token": sess!,
      },
    })
      .then((res) => res.json())
      .then((dtos: RoomsDto[]) => Promise.all(dtos.map(transformDto)))
      .then((rooms) => setRooms(rooms));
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
