import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/Auth.jsx";

export default function Login() {
  const nav = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      const u = login(email.trim(), pass);
      nav("/dashboard");
    } catch (e) { setErr(e.message); }
  }

  return (
    <div className="panel" style={{ maxWidth: 520, margin: "0 auto" }}>
      <h2 className="center">Login</h2>
      <form className="row" onSubmit={onSubmit}>
        <div>
          <label>Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} required />
        </div>
        <div>
          <label>Password</label>
          <input type="password" value={pass} onChange={e=>setPass(e.target.value)} required />
        </div>
        {err && <div className="badge" style={{ background:"#3a2430", color:"#ffb3c1" }}>{err}</div>}
        <button type="submit">Sign in</button>
      </form>
      <div className="hstack" style={{ justifyContent:"space-between", marginTop:10 }}>
        <Link to="/password">Forgot / Reset</Link>
        <Link to="/signup">Create an account</Link>
      </div>
      <p className="muted" style={{ marginTop:10 }}>
        Demo creds: admin@demo.com / admin123
      </p>
    </div>
  );
}
