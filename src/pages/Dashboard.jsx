import React from "react";

export default function Dashboard() {
  return (
    <div>
      <h2 style={styles.heading}>Dashboard</h2>

      <div style={styles.grid}>
        <div style={{ ...styles.card, borderLeft: "5px solid #0984e3" }}>
          <p style={styles.label}>Total Leads</p>
          <h3 style={styles.value}>120</h3>
        </div>

        <div style={{ ...styles.card, borderLeft: "5px solid #fdcb6e" }}>
          <p style={styles.label}>New Leads</p>
          <h3 style={styles.value}>35</h3>
        </div>

        <div style={{ ...styles.card, borderLeft: "5px solid #00b894" }}>
          <p style={styles.label}>Converted</p>
          <h3 style={styles.value}>50</h3>
        </div>

        <div style={{ ...styles.card, borderLeft: "5px solid #d63031" }}>
          <p style={styles.label}>Rejected</p>
          <h3 style={styles.value}>35</h3>
        </div>
      </div>
    </div>
  );
}

const styles = {
  heading: {
    marginBottom: 20,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 20,
  },
  card: {
    background: "#fff",
    padding: 20,
    borderRadius: 6,
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
  },
  label: {
    margin: 0,
    fontSize: 13,
    color: "#636e72",
  },
  value: {
    margin: "10px 0 0",
    fontSize: 26,
  },
};
