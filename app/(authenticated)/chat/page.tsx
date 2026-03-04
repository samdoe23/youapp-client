import ChatForm from "./components/chat-form";
import ChatMessages from "./components/chat-messages";
import { ChatOptions } from "./components/chat-options";
import { Label } from "@radix-ui/react-label";

export default function Home() {
  return (
    <div className="flex flex-col gap-2 p-2">
      <ChatOptions className="flex gap-2" />
      <Label>Messages</Label>
      <ChatMessages />
      <ChatForm />
    </div>
  );
}
