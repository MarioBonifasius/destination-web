const bcrypt = require('bcrypt');
const { User } = require('../models');

exports.login = async (req, res) => {
  try {
    const user = await User.findOne({ where: { email: req.body.email } });
    if (!user) {
      return res.render('auth/login', { error: 'Email atau password salah' });
    }

    const match = await bcrypt.compare(req.body.password, user.password);
    if (!match) {
      return res.render('auth/login', { error: 'Email atau password salah' });
    }

    req.session.user = user;
    res.redirect('/');
  } catch (err) {
    console.error('Login error:', err);
    res.render('auth/login', { error: 'Terjadi kesalahan saat login' });
  }
};

exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // prevent duplicate email
    const exists = await User.findOne({ where: { email } });
    if (exists) {
      return res.render('auth/register', { error: 'Email sudah terdaftar' });
    }

    const hash = await bcrypt.hash(password, 10);
    await User.create({ name, email, password: hash, role: role || 'user' });
    res.redirect('/login');
  } catch (err) {
    console.error('User registration error:', err);
    const message = err && err.message ? err.message : 'Terjadi kesalahan saat mendaftar';
    res.status(500).render('auth/register', { error: message });
  }
};

exports.logout = (req, res) => {
  req.session.destroy();
  res.redirect('/login');
};