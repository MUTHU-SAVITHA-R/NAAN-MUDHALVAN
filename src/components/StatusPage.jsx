import { useState, useEffect } from "react";

export default function StatusPage() {
  const [statuses, setStatuses] = useState(() => {
    const saved = localStorage.getItem("statuses");
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, name: "Bot 🤖", text: "Hello world!", time: "Today, 10:00 AM" },
          { id: 2, name: "Alice", text: "Enjoying React!", time: "Today, 9:30 AM" },
        ];
  });

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-3">
      {statuses.map(status => (
        <div key={status.id} className="flex items-center gap-3 p-3 bg-white rounded-xl shadow">
          <div className="w-12 h-12 rounded-full bg-green-400 flex items-center justify-center text-white font-bold">{status.name[0]}</div>
          <div>
            <div className="font-bold">{status.name}</div>
            <div className="text-gray-600">{status.text}</div>
            <div className="text-gray-400 text-xs">{status.time}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
