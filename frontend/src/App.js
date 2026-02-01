import { useEffect, useState } from "react";

function App() {
  const [programs, setPrograms] = useState([]);
  const [name, setName] = useState("");
  const [fee, setFee] = useState("");

  const API = "http://localhost:8081/api/programs";

  useEffect(() => {
    fetch(API)
      .then(res => res.json())
      .then(data => setPrograms(data));
  }, []);

  const addProgram = () => {
    if (!name || !fee) return;
    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, fee })
    }).then(() => {
      setName("");
      setFee("");
      fetch(API)
        .then(res => res.json())
        .then(data => setPrograms(data));
    });
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Iron Lady</h1>
        <p>Internal Program Management</p>
      </header>

      <div className="grid">
        <div className="card">
          <h2>Add Program</h2>
          <input placeholder="Program Name"
            value={name}
            onChange={e => setName(e.target.value)} />
          <input placeholder="Fee"
            value={fee}
            onChange={e => setFee(e.target.value)} />
          <button onClick={addProgram}>Save Program</button>
        </div>

        <div className="card">
          <h2>Programs</h2>
          <div className="list">
            {programs.map(p => (
              <div className="list-item" key={p.id}>
                <span>{p.name}</span>
                <span className="price">₹{p.fee}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
