import { Link, useNavigate } from "react-router-dom";
import { useWallet } from "../context/WalletContext";

export default function Navbar() {
  const { balance } = useWallet();
  const username = localStorage.getItem("username");
  const navigate = useNavigate();

  function logout() {
  localStorage.removeItem("username");
  localStorage.removeItem("token");
  window.location.href = "/login";
}

<button onClick={logout}>
  Logout
</button>


  return (
    <nav className="flex gap-6 p-6 border-b border-slate-800 items-center">
      <Link to="/">Home</Link>
      <Link to="/slots">Slots</Link>
      <Link to="/aviator">Aviator</Link>

      <span className="ml-auto text-green-400">
        ₹{balance}
      </span>

      {username && (
        <>
          <span className="text-slate-400">
            {username}
          </span>

          <button
            onClick={logout}
            className="bg-red-600 px-4 py-2 rounded"
          >
            Logout
          </button>
        </>
      )}
    </nav>
  );
}