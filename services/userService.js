const { users } = require('../models/userModel');

function findUserByUsername(username) {
  return users.find(u => u.username === username);
}

function registerUser({ username, password, favorecido }) {
  if (findUserByUsername(username)) return null;
  const user = { username, password, favorecido: !!favorecido };
  users.push(user);
  return user;
}

function authenticateUser(username, password) {
  return users.find(u => u.username === username && u.password === password);
}

function getAllUsers() {
  return users;
}

module.exports = {
  findUserByUsername,
  registerUser,
  authenticateUser,
  getAllUsers,
};
