import React, { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");

  const login = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/login", {
        method: "POST",
      });
      const data = await res.text();
      setMessage(data);
    } catch (err) {
      setMessage("Error connecting to server");
    }
  };

  const secure = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/secure");
      const data = await res.text();
      setMessage(data);
    } catch (err) {
      setMessage("Error accessing secure API");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Lab 6 App</h1>

        <button onClick={login}>Login</button>
        <button onClick={secure}>Secure API</button>

        <div className="result">{message}</div>
      </div>
    </div>
  );
}

export default App;