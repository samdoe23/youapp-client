"use client";

import { $session } from "@/lib/session-store";
import { map } from "nanostores";
import { io, Socket } from "socket.io-client";

type Context = {
  recepientId: string;
  ready: boolean;
  socket: Socket;
  messages: Message[];
};

export const $chat = map<Context>();

export async function initChat(recepientId: string) {
  const session = $session.get();
  if (session === undefined) return;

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
}
