import { useEffect, useState } from "react";
import { getCurrentUser, updateProfile, uploadAvatar } from "../api/mockApi.js";
import Avatar from "../components/Avatar.jsx";

export default function Profile() {
  const [me, setMe] = useState(getCurrentUser());
  const [form, setForm] = useState({ name: "", bio: "" });
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const m = getCurrentUser();
    setMe(m);
    setForm({ name: m?.name || "", bio: m?.bio || "" });
  }, []);

  function onChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function saveProfile() {
    const updated = updateProfile(me.id, form);
    setMe(updated);
    setMsg("Profile saved.");
    setTimeout(() => setMsg(""), 1500);
  }

  async function onAvatarChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const updated = await uploadAvatar(me.id, file);
    setMe(updated);
  }

  if (!me) return <div className="panel">No user selected.</div>;

  return (
    <div className="panel">
      <h2>My Profile</h2>
      <div className="hstack" style={{ alignItems: "flex-start", gap: 18 }}>
        <div className="vstack">
          <Avatar url={me.avatarUrl} size={96} />
          <input type="file" accept="image/*" onChange={onAvatarChange} />
          <span className="muted">PNG/JPG; preview stored locally.</span>
        </div>
        <div style={{ flex: 1 }}>
          <div className="row">
            <div>
              <label>Name</label>
              <input name="name" value={form.name} onChange={onChange} />
            </div>
            <div>
              <label>Bio</label>
              <textarea rows={4} name="bio" value={form.bio} onChange={onChange} />
            </div>
          </div>
          <div className="btn-row" style={{ marginTop: 10 }}>
            <button onClick={saveProfile}>Save</button>
            {msg && <span className="badge ok">{msg}</span>}
          </div>
          <div className="row row-2" style={{ marginTop: 18 }}>
            <div><label>Email</label><input value={me.email} disabled /></div>
            <div><label>Student ID</label><input value={me.studentId} disabled /></div>
            <div><label>Role</label><input value={me.role} disabled /></div>
            <div><label>Status</label><input value={me.active ? "Active" : "Inactive"} disabled /></div>
          </div>
        </div>
      </div>
    </div>
  );
}
