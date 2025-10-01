import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../api/mockApi.js";

export default function Signup() {
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", studentId: "", email: "", password: "" });
  const [err, setErr] = useState("");

  function onChange(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  function onSubmit(e) {
    e.preventDefault(); setErr("");
    try { registerUser(form); nav("/dashboard"); }
    catch (e) { setErr(e.message); }
  }

  return (
    <div className="panel" style={{ maxWidth: 640, margin:"0 auto" }}>
      <h2 className="center">Create your student account</h2>
      <form className="row row-2" onSubmit={onSubmit}>
        <div>
          <label>Name</label>
          <input name="name" value={form.name} onChange={onChange} required />
        </div>
        <div>
          <label>Student ID</label>
          <input name="studentId" value={form.studentId} onChange={onChange} required />
        </div>
        <div>
          <label>Email</label>
          <input name="email" type="email" value={form.email} onChange={onChange} required />
        </div>
        <div>
          <label>Password</label>
          <input name="password" type="password" value={form.password} onChange={onChange} required />
        </div>
        {err && <div className="badge" style={{ background:"#3a2430", color:"#ffb3c1" }}>{err}</div>}
        <div className="btn-row">
          <button type="submit">Sign up</button>
          <Link to="/login" className="badge">Have an account? Login</Link>
        </div>
      </form>
    </div>
  );
}
