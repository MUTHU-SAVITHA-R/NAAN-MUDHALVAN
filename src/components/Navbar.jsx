import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="flex justify-around bg-green-600 text-white p-4 shadow-md font-bold">
      <Link to="/">Chats</Link>
      <Link to="/status">Status</Link>
    </div>
  );
}
