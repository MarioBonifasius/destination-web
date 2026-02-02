const router = require('express').Router();
const c = require('../controllers/adminController');
const { isAuth, isAdmin } = require('../middlewares/authMiddleware');

router.get('/', isAuth, isAdmin, c.dashboard);
router.post('/destination', c.createDestination);
router.get('/bookings', c.bookings);

module.exports = router;
router.post('/booking/:id/status', c.updateBookingStatus);
router.get('/users', c.users);
