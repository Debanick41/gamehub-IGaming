import { createContext, useContext, useState, useEffect } from "react";

const WalletContext = createContext();

export function WalletProvider({ children }) {
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    const username = localStorage.getItem("username");

    if (!username) return;

    fetch(`http://localhost:3000/user/${username}`)
      .then((res) => res.json())
      .then((user) => {
        setBalance(user.balance);
      });
  }, []);

  return (
    <WalletContext.Provider value={{ balance, setBalance }}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  return useContext(WalletContext);
}