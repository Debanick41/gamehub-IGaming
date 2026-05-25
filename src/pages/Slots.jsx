import { useState } from "react";
import { useWallet } from "../context/WalletContext";

function Slots() {
  const { balance, setBalance } = useWallet();
  const [result, setResult] = useState("");

  const symbols = ["🍒", "🍋", "⭐", "💎"];

  function spin() {
    if (balance < 100) {
      setResult("Not enough balance!");
      return;
    }

    const s1 = symbols[Math.floor(Math.random() * symbols.length)];
    const s2 = symbols[Math.floor(Math.random() * symbols.length)];
    const s3 = symbols[Math.floor(Math.random() * symbols.length)];

    let newBalance = balance - 100;

    if (s1 === s2 && s2 === s3) {
      newBalance += 500;
      setResult(`${s1} ${s2} ${s3} — You Win ₹500!`);
    } else {
      setResult(`${s1} ${s2} ${s3} — Try Again`);
    }

    setBalance(newBalance);

    const username = localStorage.getItem("username");

    fetch(`http://localhost:3000/user/${username}/balance`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        balance: newBalance
      })
    });
  }

  return (
    <div>
      <h1>🎰 Slots Game</h1>

      <h2>Balance: ₹{balance}</h2>

      <button onClick={spin}>
        Spin (₹100)
      </button>

      <p>{result}</p>
    </div>
  );
}

export default Slots;