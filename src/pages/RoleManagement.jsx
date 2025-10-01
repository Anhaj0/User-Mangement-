import { getCurrentUser, getAllUsers, setRole } from "../api/mockApi.js";
import { useMemo, useState } from "react";

export default function RoleManagement() {
  const me = getCurrentUser();
  const [users, setUsers] = useState(getAllUsers());

  const isAdmin = me?.role === "ADMIN";
  const students = useMemo(() => users.slice().sort((a,b)=>a.name.localeCompare(b.name)), [users]);

  function onChangeRole(uid, role) {
    setRole(uid, role);
    setUsers(getAllUsers());
  }

  if (!isAdmin) {
    return <div className="panel">Only admins can manage roles.</div>;
  }

  return (
    <div className="panel">
      <h2>Role Management</h2>
      <table className="table">
        <thead>
          <tr><th>Name</th><th>Email</th><th>Student ID</th><th>Status</th><th>Role</th></tr>
        </thead>
        <tbody>
          {students.map(u => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.studentId}</td>
              <td><span className={`badge ${u.active ? "ok" : "muted"}`}>{u.active ? "Active" : "Inactive"}</span></td>
              <td>
                <select value={u.role} onChange={(e)=>onChangeRole(u.id, e.target.value)}>
                  <option value="STUDENT">STUDENT</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="muted">UM002: Admin can change user roles to keep the system secure.</p>
    </div>
  );
}
