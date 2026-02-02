const router = require('express').Router();
const c = require('../controllers/userController');
const { isAuth } = require('../middlewares/authMiddleware');

router.get('/', isAuth, c.home);
router.post('/book/:id', isAuth, c.book);
router.post('/cancel/:id', isAuth, c.cancel);
router.get('/my-bookings', isAuth, c.myBookings);

module.exports = router;

