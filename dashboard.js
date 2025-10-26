import React from "react";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Welcome to your Dashboard 🎉</h1>
      {user ? <p>Logged in as: {user.email}</p> : <p>No user found.</p>}
      <a href="/" style={{ color: "red" }}>
        Logout
      </a>
    </div>
  );
}