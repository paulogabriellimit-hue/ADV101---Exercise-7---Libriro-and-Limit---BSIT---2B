import React from "react";

export default function DashboardLayout({ children }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <aside style={{ width: "200px", background: "#333", color: "#fff", padding: "20px" }}>
        <h3>Dashboard</h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li><a href="/dashboard" style={{ color: "#fff" }}>Home</a></li>
          <li><a href="/dashboard/settings" style={{ color: "#fff" }}>Settings</a></li>
          <li><a href="/login" style={{ color: "#fff" }}>Logout</a></li>
        </ul>
      </aside>

      <main style={{ flex: 1, padding: "20px" }}>
        {children}
      </main>
    </div>
  );
}