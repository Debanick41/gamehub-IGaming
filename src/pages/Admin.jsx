import { useEffect, useState } from "react";

function Admin() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("http://localhost:3000/admin/users", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
      });
  }, []);

  const totalUsers = users.length;

  const totalBalance = users.reduce(
    (sum, user) => sum + user.balance,
    0
  );

  return (
    <div>
      <h1>📊 Admin Dashboard</h1>

      <h2>Total Users: {totalUsers}</h2>
      <h2>Total Balance: ₹{totalBalance}</h2>

      <hr />

      {users.map((user) => (
        <div key={user._id}>
          <p>
            {user.username} — ₹{user.balance}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Admin;