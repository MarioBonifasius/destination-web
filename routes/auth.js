const router = require('express').Router();
const authController = require('../controllers/authController');

// halaman login
router.get('/login', (req, res) => {
  res.render('auth/login');
});

// proses login
router.post('/login', authController.login);

// halaman register
router.get('/register', (req, res) => {
  res.render('auth/register');
});

// proses register
router.post('/register', authController.register);

// logout
router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
});

module.exports = router;
