import React from "react";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div style={styles.header}>
      <div style={styles.title}>Banking LMS</div>

      <div style={styles.userSection}>
        <span style={styles.role}>{user?.role}</span>
        <span style={styles.name}>{user?.name}</span>
        <button onClick={handleLogout} style={styles.logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

const styles = {
  header: {
    height: 55,
    backgroundColor: "#1e272e",
    color: "#fff",
    padding: "0 20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontWeight: 600,
  },
  userSection: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  role: {
    background: "#0984e3",
    padding: "3px 8px",
    borderRadius: 12,
    fontSize: 11,
  },
  name: {
    fontSize: 13,
  },
  logout: {
    background: "transparent",
    color: "#fff",
    border: "1px solid #fff",
    padding: "4px 10px",
    cursor: "pointer",
  },
};
