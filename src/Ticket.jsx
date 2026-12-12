
import { useState } from "react";

function Ticket(props) {

  const [status, setStatus] = useState(props.status);

  return (
    <div>
      <h3>{props.title}</h3>

      <p>Status: {status}</p>

      <button onClick={() => setStatus("Resolved")}>
        Resolve Ticket
      </button>
    </div>
  );
}

export default Ticket;
