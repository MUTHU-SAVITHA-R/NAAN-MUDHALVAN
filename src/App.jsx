import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ChatList from "./components/ChatList";
import ChatPage from "./components/ChatPage";
import StatusPage from "./components/StatusPage";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <Router>
      <div className="flex flex-col h-screen bg-gray-100">
        <Navbar />
        <Routes>
          <Route path="/" element={<ChatList />} />
          <Route path="/chat/:id" element={<ChatPage />} />
          <Route path="/status" element={<StatusPage />} />
        </Routes>
      </div>
    </Router>
  );
}
