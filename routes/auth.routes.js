const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../data/db');

const JWT_SECRET = process.env.JWT_SECRET || 'secret_key';

router.get('/login', (req, res) => {
  res.render('login');
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;

  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);

  const isPasswordValid = user && user.password && (
    user.password.startsWith('$2')
      ? bcrypt.compareSync(password, user.password)
      : user.password === password
  );

  if (isPasswordValid) {
    const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.cookie('token', token, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000
    });

    res.send(`<h1>Успешный вход!</h1><p>Добро пожаловать, ${user.name}!</p><p><a href="/logout">Выйти</a> | <a href="/">На главную</a></p>`);
  } else {
    res.send('<h1>Ошибка</h1><p>Неверный email или пароль!</p><a href="/login">Попробовать снова</a>');
  }
});

router.get('/register', (req, res) => {
  res.render('register');
});

router.post('/register', (req, res) => {
  const { name, email, password } = req.body;

  try {
    const hashedPassword = bcrypt.hashSync(password, 10);
    const stmt = db.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)');
    stmt.run(name, email, hashedPassword);

    res.redirect('/login');
  } catch (err) {
    res.send('<h1>Ошибка при регистрации</h1><p>Возможно, такой email уже есть.</p><a href="/register">Назад</a>');
  }
});

router.get('/logout', (req, res) => {
  res.clearCookie('token');
  res.redirect('/login');
});

// Проверка валидности токена (для Postman и API)
router.get('/verify', (req, res) => {
  let token = null;

  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1];
  } else if (req.headers.cookie) {
    const match = req.headers.cookie
      .split(';')
      .map(c => c.trim())
      .find(c => c.startsWith('token='));
    if (match) token = match.slice('token='.length);
  }

  if (!token) {
    return res.status(401).json({ valid: false, error: 'Токен отсутствует' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    res.json({ valid: true, message: 'Токен валиден', user: decoded });
  } catch (err) {
    res.status(403).json({ valid: false, error: 'Токен недействителен или истёк' });
  }
});

module.exports = router;

