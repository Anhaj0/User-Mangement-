import { useState } from "react";
import { requestPasswordReset, resetPassword } from "../api/mockApi.js";

export default function PasswordReset() {
  const [email, setEmail] = useState("");
  const [issuedToken, setIssuedToken] = useState("");
  const [token, setToken] = useState("");
  const [newPass, setNewPass] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  function issue() {
    setErr(""); setMsg("");
    try {
      const t = requestPasswordReset(email.trim());
      setIssuedToken(t);
      setMsg("Reset link issued (token shown below for demo).");
    } catch (e) { setErr(e.message); }
  }
  function doReset() {
    setErr(""); setMsg("");
    try {
      resetPassword(token.trim(), newPass);
      setMsg("Password updated.");
    } catch (e) { setErr(e.message); }
  }

  return (
    <div className="panel">
      <h2>Password Reset</h2>
      <div className="row row-2">
        <div>
          <label>Enter your account email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" />
          <div className="btn-row" style={{ marginTop: 8 }}>
            <button onClick={issue}>Request reset link</button>
          </div>
          {issuedToken && (
            <p className="muted" style={{ marginTop: 10 }}>
              Demo token (normally emailed): <code>{issuedToken}</code>
            </p>
          )}
        </div>
        <div>
          <label>Paste token</label>
          <input value={token} onChange={e=>setToken(e.target.value)} />
          <label>New password</label>
          <input type="password" value={newPass} onChange={e=>setNewPass(e.target.value)} />
          <div className="btn-row" style={{ marginTop: 8 }}>
            <button className="ok" onClick={doReset}>Set new password</button>
          </div>
        </div>
      </div>
      {msg && <p className="badge ok" style={{ marginTop: 10 }}>{msg}</p>}
      {err && <p className="badge" style={{ background:"#3a2430", color:"#ffb3c1", marginTop: 10 }}>{err}</p>}
      <p className="muted">UM004: Students can recover access via a reset flow.</p>
    </div>
  );
}
