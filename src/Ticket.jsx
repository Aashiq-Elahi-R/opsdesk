
import { useState } from "react";

function Ticket(props) {

  const [status, setStatus] = useState(props.status);

  return (
    <div>
      <h3>{props.title}</h3>
      <p>Status: {props.status}</p>
    </div>
  );
}

export default Ticket;
