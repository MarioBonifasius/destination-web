const router = require('express').Router();
const authController = require('../controllers/authController');
const { isGuest, isAuth } = require('../middlewares/authMiddleware');

// halaman login
router.get('/login', isGuest, (req, res) => {
  res.render('auth/login');
});

// proses login
router.post('/login', isGuest, authController.login);

// halaman register
router.get('/register', isGuest, (req, res) => {
  res.render('auth/register');
});

// proses register
router.post('/register', isGuest, authController.register);

// logout
router.get('/logout', isAuth, (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
});

module.exports = router;
