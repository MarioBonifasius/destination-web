exports.isAuth = (req, res, next) => {
  if (!req.session.user) return res.redirect('/login');
  next();
};

exports.isAdmin = (req, res, next) => {
  if (req.session.user.role !== 'admin') return res.status(403).send('Akses Ditolak: Anda bukan admin');
  next();
};

exports.isGuest = (req, res, next) => {
  if (req.session.user) return res.redirect('/');
  next();
};
