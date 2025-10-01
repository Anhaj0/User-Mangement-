import { useAuth } from "../context/Auth.jsx";
import { getAllUsers, getConnectionsFor } from "../api/mockApi.js";

export default function DashboardAdmin() {
  const { user } = useAuth();
  const users = getAllUsers();
  const conns = getConnectionsFor(user.id);

  return (
    <div className="panel">
      <h2>Admin Dashboard</h2>
      <div className="row row-2">
        <div className="panel">
          <h3>System Snapshot</h3>
          <p>Total users: <b>{users.length}</b></p>
          <p>Connections/Requests: <b>{conns.length}</b></p>
        </div>
        <div className="panel">
          <h3>Quick links</h3>
          <ul>
            <li><a href="/roles">Manage Roles</a></li>
            <li><a href="/deactivate">Deactivate Accounts</a></li>
            <li><a href="/search">Search Students</a></li>
            <li><a href="/profile">My Profile</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
