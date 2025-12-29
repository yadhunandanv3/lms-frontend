import React from "react";
export default function LeadCard({ lead }) {
  return (
    <div
      style={{
        background: "white",
        padding: 15,
        borderRadius: 6,
        width: 220,
      }}
    >
      <h4>{lead.name}</h4>
      <p>Product: {lead.product}</p>
      <p>Status: {lead.status}</p>
    </div>
  );
}
