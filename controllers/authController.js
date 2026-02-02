const bcrypt = require('bcrypt');
const { User } = require('../models');

exports.login = async (req, res) => {
  const user = await User.findOne({ where: { email: req.body.email } });
  if (!user) return res.redirect('/login');

  const match = await bcrypt.compare(req.body.password, user.password);
  if (!match) return res.redirect('/login');

  req.session.user = user;
  res.redirect('/');
};

exports.register = async (req, res) => {
  const hash = await bcrypt.hash(req.body.password, 10);
  await User.create({ ...req.body, password: hash });
  res.redirect('/login');
};
exports.logout = (req, res) => {
  req.session.destroy();
  res.redirect('/login');
}