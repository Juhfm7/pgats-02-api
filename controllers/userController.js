const userService = require('../services/userService');

exports.register = (req, res) => {
  const { username, password, favorecido } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Usuário e senha são obrigatórios.' });
  }
  const user = userService.registerUser({ username, password, favorecido });
  if (!user) {
    return res.status(409).json({ error: 'Usuário já existe.' });
  }
  res.status(201).json({ message: 'Usuário registrado com sucesso.', user });
};

exports.login = (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Usuário e senha são obrigatórios.' });
  }
  const user = userService.authenticateUser(username, password);
  if (!user) {
    return res.status(401).json({ error: 'Credenciais inválidas.' });
  }
  res.json({ message: 'Login realizado com sucesso.', user });
};

exports.getUsers = (req, res) => {
  res.json(userService.getAllUsers());
};
