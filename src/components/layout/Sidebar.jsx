import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div
      style={{
        width: "220px",
        minHeight: "100vh",
        background: "#353b48",
        color: "white",
        padding: "20px",
      }}
    >
      <h4>Menu</h4>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>
          <Link to="/">Dashboard</Link>
        </li>
        <li>
          <Link to="/leads">Leads</Link>
        </li>
      </ul>
    </div>
  );
}
