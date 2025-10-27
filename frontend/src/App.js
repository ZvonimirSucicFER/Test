import { useState, useEffect } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [selectedProgram, setSelectedProgram] = useState("hello");
  const [output, setOutput] = useState("");

  // Check connection on load
  useEffect(() => {
    fetch("http://10.105.130.126:8000/api/hello")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("Backend not reachable"));
  }, []);

  const runProgram = async () => {
    setOutput("Running...");
    try {
      const res = await fetch(`http://10.105.130.126:8000/api/run?program=${selectedProgram}`, {
        method: "POST",
      });
      const data = await res.json();
      setOutput(data.result || data.detail || "No output");
    } catch (err) {
      setOutput("Error: " + err.message);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h1>React + FastAPI Connection Test ⚡</h1>
      <p>Status: <strong>{message}</strong></p>

      <div style={{ marginTop: "2rem" }}>
        <label>Select Python Program: </label>
        <select
          value={selectedProgram}
          onChange={(e) => setSelectedProgram(e.target.value)}
        >
          <option value="hello">Hello Program</option>
          <option value="sum">Sum 1–10</option>
          <option value="reverse">Reverse String</option>
        </select>

        <button style={{ marginLeft: "1rem" }} onClick={runProgram}>
          Run
        </button>

        <h3 style={{ marginTop: "2rem" }}>Result:</h3>
        <pre>{output}</pre>
      </div>
    </div>
  );
}

export default App;

