import React, { useState } from "react";
import LeadList from "../components/leads/LeadList";

export default function Leads() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const leads = [
    { id: 1, name: "Ramesh Kumar", product: "Home Loan", status: "NEW" },
    { id: 2, name: "Anita Sharma", product: "Health Insurance", status: "IN_PROGRESS" },
    { id: 3, name: "Vijay Singh", product: "Car Loan", status: "CONVERTED" },
    { id: 4, name: "Suresh Rao", product: "Life Insurance", status: "NEW" },
  ];

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch = lead.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "ALL" || lead.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      <h2>Leads</h2>

      {/* Filters */}
      <div style={styles.filters}>
        <input
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.input}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={styles.select}
        >
          <option value="ALL">All Status</option>
          <option value="NEW">New</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="CONVERTED">Converted</option>
        </select>
      </div>

      <LeadList leads={filteredLeads} />
    </div>
  );
}

const styles = {
  filters: {
    display: "flex",
    gap: 10,
    marginBottom: 10,
  },
  input: {
    padding: 8,
    width: 220,
  },
  select: {
    padding: 8,
  },
};
