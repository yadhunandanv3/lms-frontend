import React from "react";

export default function LeadList({ leads }) {
  return (
    <div style={styles.wrapper}>
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Product</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id}>
              <td>{lead.name}</td>
              <td>{lead.product}</td>
              <td>
                <span style={getStatusStyle(lead.status)}>
                  {lead.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  wrapper: {
    marginTop: 20,
    background: "#fff",
    borderRadius: 6,
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
    overflow: "hidden",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
};

function getStatusStyle(status) {
  const base = {
    padding: "4px 12px",
    borderRadius: 12,
    fontSize: 12,
    fontWeight: 600,
    display: "inline-block",
  };

  switch (status) {
    case "NEW":
      return { ...base, background: "#dfe6fd", color: "#0984e3" };
    case "IN_PROGRESS":
      return { ...base, background: "#fff3cd", color: "#856404" };
    case "CONVERTED":
      return { ...base, background: "#d4edda", color: "#155724" };
    default:
      return base;
  }
}
