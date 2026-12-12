
import Ticket from "./Ticket";

function App() {

  const tickets = [
    { title: "Login issue", status: "Open" },
    { title: "Payment failure", status: "Pending" },
    { title: "Account access", status: "Closed" },
    { title: "Password Reset", status: "Open" },
    { title: "Network Issue" , status: "Open"}
  ];

  return (
    <div>
      <h1>OpsDesk</h1>
      <h2>Support Dashboard</h2>

      <p>Welcome to the company support portal.</p>

      <h2>My Tickets</h2>

      {tickets.map((ticket, index) => (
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
