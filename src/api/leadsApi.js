export async function fetchLeads() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

  return users.map((u) => ({
    id: u.id,
    name: u.name,
    product: "Insurance",
    status: u.id % 2 === 0 ? "QUALIFIED" : "NEW",
  }));
}
