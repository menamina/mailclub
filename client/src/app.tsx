import { io } from "socket.io-client";
import { useEffect, useState } from "react";

const socket = io("http://localhost:5555");

function App() {
  const [msg, setMsg] = useState("");
  const [received, setReceived] = useState("");

  function sendMsg() {
    socket.emit("sendmsg", {
      msg,
    });
  }

  useEffect(() => {
    socket.on("receivemsg", (data) => {
      setReceived(data.msg);
    });
  }, [socket]);

  return (
    <div>
      <input
        type="text"
        placeholder="type..."
        onChange={(e) => {
          setMsg(e.target.value);
        }}
      />
      <button onClick={sendMsg}>send</button>
      <h1>Message: {received} </h1>
    </div>
  );
}

export default App;
