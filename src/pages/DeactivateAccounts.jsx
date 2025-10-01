import { getAllUsers, getCurrentUser, setActive } from "../api/mockApi.js";
import { useState } from "react";

export default function DeactivateAccounts() {
  const me = getCurrentUser();
  const [users, setUsers] = useState(getAllUsers());
  const isAdmin = me?.role === "ADMIN";

  function toggle(uid, active) {
    setActive(uid, active);
    setUsers(getAllUsers());
  }

  if (!isAdmin) {
    return <div className="panel">Only admins can deactivate accounts.</div>;
  }

  return (
    <div className="panel">
      <h2>Deactivate Accounts</h2>
      <table className="table">
        <thead>
          <tr><th>Name</th><th>Email</th><th>Status</th><th>Action</th></tr>
        </thead>
        <tbody>
          {users.map(u=>(
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <span className={`badge ${u.active ? "ok":"muted"}`}>
                  {u.active ? "Active" : "Inactive"}
                </span>
              </td>
              <td className="btn-row">
                {u.active ? (
                  <button className="warn" onClick={()=>toggle(u.id, false)}>Deactivate</button>
                ) : (
                  <button className="ok" onClick={()=>toggle(u.id, true)}>Reactivate</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="muted">UM006: Admins keep the system secure by disabling inactive users.</p>
    </div>
  );
}
