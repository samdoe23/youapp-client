"use client";

import { map } from "nanostores";
import { Socket } from "socket.io-client";

type Context = {
  recepientId: string;
  ready: boolean;
  socket: Socket;
  messages: Message[];
};

export const $chat = map<Context>();
