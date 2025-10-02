import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function ChatList() {
  const [chats, setChats] = useState(() => {
    const saved = localStorage.getItem("chats");
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, name: "Bot 🤖", lastMessage: "Hello!", time: "10:00 AM" },
          { id: 2, name: "Alice", lastMessage: "Hi there!", time: "9:30 AM" },
        ];
  });

  return (
    <div className="flex-1 overflow-y-auto">
      {chats.map(chat => (
        <Link
          to={`/chat/${chat.id}`}
          key={chat.id}
          className="flex justify-between items-center p-4 border-b hover:bg-gray-200"
        >
          <div>
            <div className="font-bold">{chat.name}</div>
            <div className="text-gray-600">{chat.lastMessage}</div>
          </div>
          <div className="text-gray-500 text-sm">{chat.time}</div>
        </Link>
      ))}
    </div>
  );
}
