import { useAuth } from "../context/Auth.jsx";
import { getConnectionsFor, respondConnection } from "../api/mockApi.js";

export default function DashboardStudent() {
  const { user } = useAuth();
  const requests = getConnectionsFor(user.id).filter(r => r.toId === user.id && r.status === "PENDING");

  function act(rid, ok) {
    respondConnection(rid, ok);
    window.location.reload();
  }

  return (
    <div className="panel">
      <h2>Student Dashboard</h2>
      <div className="row row-2">
        <div className="panel">
          <h3>Pending requests</h3>
          {requests.length === 0 && <p className="muted">No pending invites.</p>}
          {requests.map(r=>(
            <div key={r.id} className="hstack" style={{ justifyContent:"space-between", marginBottom:8 }}>
              <span>Someone wants to connect with you.</span>
              <div className="btn-row">
                <button className="ok" onClick={()=>act(r.id,true)}>Accept</button>
                <button className="danger" onClick={()=>act(r.id,false)}>Reject</button>
              </div>
            </div>
          ))}
        </div>
        <div className="panel">
          <h3>Quick links</h3>
          <ul>
            <li><a href="/search">Find classmates</a></li>
            <li><a href="/profile">Edit my profile</a></li>
            <li><a href="/password">Reset password</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
