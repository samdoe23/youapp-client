import ChatList from "@/app/(authenticated)/chat/components/chat-list";
import ChatForm from "./components/chat-form";
import ChatMessages from "./components/chat-messages";
import { Label } from "@radix-ui/react-label";

export default function Home() {
  return (
    <div className="flex gap-2 p-2">
      <ChatList />
      <div className="flex flex-1 flex-col gap-2">
        <Label>Messages</Label>
        <ChatMessages />
        <ChatForm />
      </div>
    </div>
  );
}
