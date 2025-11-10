const USERS_KEY = "reactauth_users_v1";
const CURRENT_KEY = "reactauth_current_v1";

function loadUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}
function setCurrent(user) {
  localStorage.setItem(CURRENT_KEY, JSON.stringify(user));
}
function clearCurrent() {
  localStorage.removeItem(CURRENT_KEY);
}

export function getCurrentUser() {
  return JSON.parse(localStorage.getItem(CURRENT_KEY) || "null");
}

function simpleHash(str) {
  return btoa(str);
}

export function register({ name, email, password }) {
  const users = loadUsers();
  if (users.find((u) => u.email === email)) {
    return { success: false, message: "Email already in use." };
  }
  const newUser = {
    id: Date.now().toString(),
    name,
    email,
    password: simpleHash(password),
  };
  users.push(newUser);
  saveUsers(users);
  setCurrent({ id: newUser.id, name: newUser.name, email: newUser.email });
  return { success: true, user: getCurrentUser() };
}

export function login(email, password) {
  const users = loadUsers();
  const hashed = simpleHash(password);
  const found = users.find((u) => u.email === email && u.password === hashed);
  if (!found) return { success: false, message: "Invalid credentials." };
  setCurrent({ id: found.id, name: found.name, email: found.email });
  return { success: true, user: getCurrentUser() };
}

export function logout() {
  clearCurrent();
  return { success: true };
}

export function updateUser({ name, email }) {
  const current = getCurrentUser();
  if (!current) return { success: false, message: "No logged in user." };

  const users = loadUsers();
  // check if email is taken by other user
  if (users.some((u) => u.email === email && u.id !== current.id)) {
    return { success: false, message: "Email already in use." };
  }

  const updatedUsers = users.map((u) =>
    u.id === current.id ? { ...u, name, email } : u
  );
  saveUsers(updatedUsers);
  const updated = { ...current, name, email };
  setCurrent(updated);
  return { success: true, user: updated };
}
