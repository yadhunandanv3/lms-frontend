import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
  const emailRef = useRef(null);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    const email = emailRef.current.value;

    if (!email) {
      setError("Email is required");
      return;
    }

    login({ name: "Admin User", role: "ADMIN" });
    navigate("/");
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Banking LMS</h2>
        <p style={styles.subText}>Admin Login</p>

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Email</label>
          <input
            ref={emailRef}
            placeholder="admin@bank.com"
            style={styles.input}
          />

          {error && <p style={styles.error}>{error}</p>}

          <button type="submit" style={styles.button}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

/* 👇 ADD STYLES BELOW THE COMPONENT */
const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #dfe6e9, #b2bec3)",
  },
  card: {
    width: 360,
    padding: 30,
    backgroundColor: "#fff",
    borderRadius: 8,
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  },
  heading: {
    margin: 0,
    textAlign: "center",
    fontSize: 22,
  },
  subText: {
    textAlign: "center",
    marginBottom: 20,
    color: "#636e72",
    fontSize: 14,
  },
  label: {
    fontSize: 13,
    fontWeight: 600,
  },
  input: {
    width: "100%",
    padding: "10px",
    marginTop: 6,
    marginBottom: 15,
    borderRadius: 4,
    border: "1px solid #ccc",
  },
  button: {
    width: "100%",
    padding: 10,
    backgroundColor: "#0984e3",
    color: "#fff",
    border: "none",
    borderRadius: 4,
    fontWeight: 600,
  },
  error: {
    color: "red",
    fontSize: 12,
    marginBottom: 10,
  },
};
