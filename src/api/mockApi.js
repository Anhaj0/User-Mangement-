import { v4 as uuid } from "uuid";

const KEY = "um_users_v2";
const KEY_RESET = "um_resets_v1";
const KEY_CURRENT = "um_current_user_v1";
const KEY_CONN = "um_connections_v1"; // connection requests + accepted
const KEY_MSG  = "um_threads_v1";     // chat threads

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function write(key, val) { localStorage.setItem(key, JSON.stringify(val)); }

export function seedIfEmpty() {
  if (read(KEY, null)) return;
  const admin = {
    id: uuid(), role: "ADMIN", active: true,
    name: "Admin User", email: "admin@demo.com", studentId: "A000",
    password: "admin123", avatarUrl: "", bio: "System administrator"
  };
  const ali = {
    id: uuid(), role: "STUDENT", active: true,
    name: "Ali Rahman", email: "ali@student.com", studentId: "S101",
    password: "pass101", avatarUrl: "", bio: "Year 2 student"
  };
  write(KEY, [admin, ali]);
  write(KEY_RESET, []);
  write(KEY_CONN, []); // {id, fromId, toId, status}
  write(KEY_MSG, []);  // {id, a, b, messages:[{id, fromId, text, ts}]}
  write(KEY_CURRENT, null);
}

/* ---------- Auth ---------- */
export function login(email, password) {
  const u = read(KEY, []).find(x => x.email === email && x.password === password && x.active);
  if (!u) throw new Error("Invalid credentials or inactive account.");
  write(KEY_CURRENT, u.id);
  return u;
}
export function logout() { write(KEY_CURRENT, null); }
export function getCurrentUser() {
  const id = read(KEY_CURRENT, null);
  return read(KEY, []).find(u => u.id === id) || null;
}
export function switchCurrentUser(id) { write(KEY_CURRENT, id); } // dev helper

/* ---------- Users ---------- */
export function getAllUsers() { return read(KEY, []); }

export function registerUser({ name, email, studentId, password }) {
  const users = getAllUsers();
  if (users.some(u => u.email === email)) throw new Error("Email already exists.");
  const user = {
    id: uuid(), role: "STUDENT", active: true,
    name, email, studentId, password, avatarUrl: "", bio: ""
  };
  write(KEY, [...users, user]);
  write(KEY_CURRENT, user.id);
  return user;
}

export function updateProfile(userId, patch) {
  const users = getAllUsers();
  const idx = users.findIndex(u => u.id === userId);
  if (idx < 0) throw new Error("User not found.");
  users[idx] = { ...users[idx], ...patch };
  write(KEY, users);
  return users[idx];
}
export function setRole(userId, role) { return updateProfile(userId, { role }); }
export function setActive(userId, active) { return updateProfile(userId, { active }); }

export async function uploadAvatar(userId, file) {
  const url = URL.createObjectURL(file);
  return updateProfile(userId, { avatarUrl: url });
}

/* ---------- Password reset (demo) ---------- */
export function requestPasswordReset(email) {
  const users = getAllUsers();
  const user = users.find(u => u.email === email);
  if (!user) throw new Error("No account with that email.");
  const resets = read(KEY_RESET, []);
  const token = uuid();
  resets.push({ token, userId: user.id, createdAt: Date.now() });
  write(KEY_RESET, resets);
  return token;
}
export function resetPassword(token, newPassword) {
  const resets = read(KEY_RESET, []);
  const entry = resets.find(r => r.token === token);
  if (!entry) throw new Error("Invalid token.");
  updateProfile(entry.userId, { password: newPassword });
  write(KEY_RESET, resets.filter(r => r.token !== token));
  return true;
}

/* ---------- Search ---------- */
export function searchStudents(query) {
  const q = (query || "").trim().toLowerCase();
  if (!q) return [];
  return getAllUsers()
    .filter(u => u.role === "STUDENT")
    .filter(u =>
      (u.name?.toLowerCase() ?? "").includes(q) ||
      (u.studentId?.toLowerCase() ?? "").includes(q) ||
      (u.email?.toLowerCase() ?? "").includes(q)
    );
}

/* ---------- Connections ---------- */
export function getConnectionsFor(userId) {
  return read(KEY_CONN, []).filter(c => c.fromId === userId || c.toId === userId);
}
export function connectionBetween(a, b) {
  return read(KEY_CONN, []).find(
    c => (c.fromId === a && c.toId === b) || (c.fromId === b && c.toId === a)
  ) || null;
}
export function sendConnectionRequest(fromId, toId) {
  if (fromId === toId) throw new Error("Cannot connect to yourself.");
  const existing = connectionBetween(fromId, toId);
  if (existing && existing.status !== "REJECTED") throw new Error("Request already exists.");
  const rec = { id: uuid(), fromId, toId, status: "PENDING" };
  write(KEY_CONN, [...read(KEY_CONN, []), rec]);
  return rec;
}
export function respondConnection(reqId, accept) {
  const list = read(KEY_CONN, []);
  const idx = list.findIndex(r => r.id === reqId);
  if (idx < 0) throw new Error("Request not found.");
  list[idx].status = accept ? "ACCEPTED" : "REJECTED";
  write(KEY_CONN, list);
  return list[idx];
}

/* ---------- Chat Threads ---------- */
function threadKey(a, b) {
  // deterministic (smallest id first)
  return [a, b].sort().join("-");
}
export function getOrCreateThread(a, b) {
  const sortedKey = threadKey(a, b);
  let threads = read(KEY_MSG, []);
  let t = threads.find(x => threadKey(x.a, x.b) === sortedKey);
  if (!t) {
    t = { id: uuid(), a, b, messages: [] };
    threads = [...threads, t];
    write(KEY_MSG, threads);
  }
  return t;
}
export function listThreadsFor(userId) {
  const threads = read(KEY_MSG, []);
  return threads.filter(t => t.a === userId || t.b === userId);
}
export function sendMessage(threadId, fromId, text) {
  const threads = read(KEY_MSG, []);
  const idx = threads.findIndex(t => t.id === threadId);
  if (idx < 0) throw new Error("Thread not found.");
  const msg = { id: uuid(), fromId, text, ts: Date.now() };
  threads[idx].messages.push(msg);
  write(KEY_MSG, threads);
  return msg;
}
