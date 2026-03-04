import { $chat } from "@/lib/chat-store";
import { $session } from "@/lib/session-store";
import { effect } from "nanostores";

effect([$session, $chat], (session, chat) => {
  if (chat.recepientId !== undefined && session !== undefined) {
    $chat.setKey("ready", true);
  }
});
