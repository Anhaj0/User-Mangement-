import { useMemo, useState } from "react";
import { searchStudents, connectionBetween, sendConnectionRequest } from "../api/mockApi.js";
import { useAuth } from "../context/Auth.jsx";

export default function StudentSearch() {
  const { user } = useAuth();
  const [q, setQ] = useState("");
  const results = useMemo(() => searchStudents(q), [q]);
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");

  function connect(toId) {
    setErr(""); setOk("");
    try {
      sendConnectionRequest(user.id, toId);
      setOk("Request sent.");
      setTimeout(()=>setOk(""), 1200);
    } catch (e) { setErr(e.message); }
  }

  return (
    <div className="panel">
      <h2>Search Students</h2>
      <div className="row">
        <div>
          <label>Search by name / ID / email</label>
          <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="e.g., Ali or S101" />
        </div>
      </div>

      {err && <p className="badge" style={{ background:"#3a2430", color:"#ffb3c1", marginTop:10 }}>{err}</p>}
      {ok && <p className="badge ok" style={{ marginTop:10 }}>{ok}</p>}

      <table className="table" style={{ marginTop: 12 }}>
        <thead>
          <tr><th>Name</th><th>Email</th><th>Student ID</th><th>Status</th><th>Connect</th></tr>
        </thead>
        <tbody>
          {results.map(u=>{
            const rel = user ? connectionBetween(user.id, u.id) : null;
            const label = !user ? "Login to connect"
              : u.id === user.id ? "You"
              : rel?.status === "ACCEPTED" ? "Connected"
              : rel?.status === "PENDING" ? "Pending…"
              : "Connect";
            const disabled = !user || u.id === user.id || rel?.status === "PENDING" || rel?.status === "ACCEPTED";
            return (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.studentId}</td>
                <td><span className={`badge ${u.active ? "ok":"muted"}`}>{u.active?"Active":"Inactive"}</span></td>
                <td>
                  <button disabled={disabled} onClick={()=>connect(u.id)}>
                    {label}
                  </button>
                </td>
              </tr>
            );
          })}
          {results.length === 0 && (
            <tr><td colSpan={5} className="muted">Type to search…</td></tr>
          )}
        </tbody>
      </table>
      <p className="muted">Send a request; the other student accepts/rejects from their dashboard. (Chat can be added later.)</p>
    </div>
  );
}
