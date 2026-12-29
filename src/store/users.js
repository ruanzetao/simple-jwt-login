// In-memory user store for this example.
// Replace with a real database (e.g. Postgres/MongoDB) for production.
const users = [];
let nextId = 1;

function findByEmail(email) {
  return users.find((u) => u.email === email);
}

function create({ email, passwordHash }) {
  const user = { id: nextId++, email, passwordHash, createdAt: new Date().toISOString() };
  users.push(user);
  return user;
}

module.exports = { findByEmail, create };
