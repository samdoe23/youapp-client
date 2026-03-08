"use client";

import { $session } from "@/lib/session-store";
import { map } from "nanostores";
import { io, Socket } from "socket.io-client";
import { joinURL } from "ufo";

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

  const socketUrl = new URL(
    joinURL(process.env.NEXT_PUBLIC_API_URL!, "socket.io"),
  );
  const socket = io(socketUrl.origin, {
    path: socketUrl.pathname,
    extraHeaders: {
      "x-access-token": session,
    },
  });
  const ack: boolean = await socket.emitWithAck("messages", {
    from: recepientId,
  });

  if (ack === false) {
    return;
  }

  $chat.set({
    recepientId,
    socket,
    ready: true,
    messages: [],
  });

  $chat.get().socket.on("messages", (msg: Message) => {
    $chat.setKey("messages", [...$chat.get().messages, msg]);
  });
}
