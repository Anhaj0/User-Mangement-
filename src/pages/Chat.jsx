import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/Auth.jsx";
import {
  getAllUsers,
  connectionBetween,
  getConnectionsFor,
  getOrCreateThread,
  listThreadsFor,
  sendMessage
} from "../api/mockApi.js";

export default function Chat() {
  const { user } = useAuth();
  const users = getAllUsers();

  // Only show accepted connections as people you can chat with
  const accepted = useMemo(() => {
    return getConnectionsFor(user.id)
      .filter(c => c.status === "ACCEPTED")
      .map(c => (c.fromId === user.id ? c.toId : c.fromId));
  }, [user.id]);

  const buddies = users.filter(u => accepted.includes(u.id));

  // Prepare threads
  const initialThread = buddies[0] ? getOrCreateThread(user.id, buddies[0].id) : null;
  const [active, setActive] = useState(initialThread);
  const [text, setText] = useState("");

  useEffect(() => {
    if (!active && buddies[0]) setActive(getOrCreateThread(user.id, buddies[0].id));
    // eslint-disable-next-line
  }, [buddies.length]);

  function openChat(withId) {
    setActive(getOrCreateThread(user.id, withId));
  }

  function send() {
    if (!text.trim() || !active) return;
    sendMessage(active.id, user.id, text.trim());
    setText("");
    // refresh by resetting active
    setActive({ ...getOrCreateThread(active.a, active.b) });
  }

  if (buddies.length === 0) {
    return (
      <div className="panel">
        <h2>Chat</h2>
        <p className="muted">No accepted connections yet. Send a request from <a href="/search">Search</a> and ask them to accept.</p>
      </div>
    );
  }

  const partnerId = active ? (active.a === user.id ? active.b : active.a) : null;
  const partner = users.find(u => u.id === partnerId);

  return (
    <div className="panel">
      <h2>Chat</h2>
      <div className="row row-2">
        {/* left: people list */}
        <div className="panel" style={{ padding: 0 }}>
          <div style={{ borderBottom: "1px solid var(--border)", padding: 12 }}>
            <b>Connections</b>
          </div>
          <div>
            {buddies.map(b => (
              <button
                key={b.id}
                className="secondary"
                style={{
                  width: "100%", textAlign: "left", border: "none",
                  borderBottom: "1px solid var(--border)", borderRadius: 0, padding: 12,
                  background: partnerId === b.id ? "#162131" : "#0e1620"
                }}
                onClick={() => openChat(b.id)}
              >
                {b.name} <span className="muted">({b.studentId || b.email})</span>
              </button>
            ))}
          </div>
        </div>

        {/* right: chat window */}
        <div className="panel" style={{ display: "flex", flexDirection: "column", minHeight: 420 }}>
          <div className="hstack" style={{ justifyContent: "space-between", borderBottom: "1px solid var(--border)", paddingBottom: 8 }}>
            <b>{partner?.name}</b>
            <span className="badge">Chat thread</span>
          </div>

          <div style={{ flex: 1, overflowY: "auto", padding: "12px 4px" }}>
            {active?.messages?.length === 0 && (
              <p className="muted">Say hi 👋</p>
            )}
            {active?.messages?.map(m => (
              <div
                key={m.id}
                className="hstack"
                style={{
                  justifyContent: m.fromId === user.id ? "flex-end" : "flex-start",
                  marginBottom: 8
                }}
              >
                <div
                  className="badge"
                  style={{
                    background: m.fromId === user.id ? "#1f3b66" : "#23324a",
                    color: "#e8eef7",
                    maxWidth: "70%"
                  }}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="hstack" style={{ gap: 8 }}>
            <input
              placeholder="Type a message…"
              value={text}
              onChange={e => setText(e.target.value)}
              onKeyDown={e => (e.key === "Enter" ? send() : null)}
            />
            <button onClick={send}>Send</button>
          </div>
        </div>
      </div>
    </div>
  );
}
