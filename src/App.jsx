
import Ticket from "./Ticket";
import { useState } from "react";


function App() {

  const tickets = [
    { title: "Login issue", status: "Open" },
    { title: "Payment failure", status: "Pending" },
    { title: "Account access", status: "Closed" },
    { title: "Password Reset", status: "Open" },
    { title: "Network Issue" , status: "Open"}
  ];

  const [search, setSearch] = useState("");

  return (
    <div>
      <h1>OpsDesk</h1>
      <h2>Support Dashboard</h2>

      <p>Welcome to the company support portal.</p>

      <h2>My Tickets</h2>

      <input type="text" placeholder="Search tickets..." value={search} onChange={(e) => setSearch(e.target.value)}
      />

      {tickets
  .filter((ticket) =>
    ticket.title.toLowerCase().includes(search.toLowerCase())
  )
  .map((ticket, index) => (
    <Ticket
      key={index}
      title={ticket.title}
      status={ticket.status}
    />
  ))}

      <h2>Total Tickets: {tickets.length}</h2>
    </div>
  );
}

export default App;
