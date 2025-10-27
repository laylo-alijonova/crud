// sidebar.jsx

import React from "react";

export default function Sidebar({ active, setActive }) {
  return (
    <aside className="sidebar">
      <h2 className="logo">CRUD OPERATIONS</h2>

      <div className="admin-info">
        <div className="avatar">
          <img src={"https://sriit.ac.in/tool/plugins/images/users/1.jpg"} alt="" />
        </div>
        <div>
          <h4>Karthi Madesh</h4>
          <p>Admin</p>
        </div>
      </div>

      <ul className="menu">
        <li className={active === "home" ? "active" : ""} onClick={() => setActive("home")}>🏠 Home</li>
        <li className={active === "students" ? "active" : ""} onClick={() => setActive("students")}>🎓 Students</li>
        <li className={active === "payment" ? "active" : ""} onClick={() => setActive("payment")}>💳 Payment</li>
        <li>📑 Report</li>
        <li>⚙️ Settings</li>
      </ul>

      <button className="logout">🚪 Logout</button>
    </aside>
  );
}
