import { useState } from "react";
import { useWallet } from "../context/WalletContext";

function Aviator() {
  const { balance, setBalance } = useWallet();

  const [multiplier, setMultiplier] = useState(1.0);
  const [running, setRunning] = useState(false);
  const [cashedOut, setCashedOut] = useState(false);
  const [intervalId, setIntervalId] = useState(null);

  function updateBalance(newBalance) {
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

  function startRound() {
    if (running || balance < 100) return;

    const newBalance = balance - 100;
    updateBalance(newBalance);

    setMultiplier(1.0);
    setRunning(true);
    setCashedOut(false);

    const id = setInterval(() => {
      setMultiplier((prev) => {
        const next = +(prev + 0.1).toFixed(2);

        if (Math.random() < 0.05) {
          clearInterval(id);
          setRunning(false);

          if (!cashedOut) {
            alert("💥 Crashed! You lost.");
          }
        }

        return next;
      });
    }, 500);

    setIntervalId(id);
  }

  function cashOut() {
    if (!running || cashedOut) return;

    clearInterval(intervalId);

    const winnings = Math.floor(100 * multiplier);
    const newBalance = balance + winnings;

    updateBalance(newBalance);

    setRunning(false);
    setCashedOut(true);

    alert(`You cashed out ₹${winnings}`);
  }

  return (
    <div>
      <h1>✈️ Aviator</h1>

      <h2>Balance: ₹{balance}</h2>

      <h1>{multiplier}x</h1>

      <button onClick={startRound}>
        Start Round (₹100)
      </button>

      <button onClick={cashOut}>
        Cash Out
      </button>
    </div>
  );
}

export default Aviator;