const router = require('express').Router();
const c = require('../controllers/adminController');
const { isAuth, isAdmin } = require('../middlewares/authMiddleware');

router.get('/', isAuth, isAdmin, c.dashboard);
router.get('/add', isAuth, isAdmin, (req, res) => {
  res.render('admin/add-destination', { user: req.session.user });
});
router.post('/destination', isAuth, isAdmin, c.createDestination);
router.get('/edit/:id', isAuth, isAdmin, async (req, res) => {
  const { Destination } = require('../models');
  const destination = await Destination.findByPk(req.params.id);
  res.render('admin/edit-destination', { destination, user: req.session.user });
});
router.post('/update/:id', isAuth, isAdmin, async (req, res) => {
  const { Destination } = require('../models');
  await Destination.update(req.body, { where: { id: req.params.id } });
  res.redirect('/admin');
});
router.post('/delete/:id', isAuth, isAdmin, async (req, res) => {
  const { Destination } = require('../models');
  await Destination.destroy({ where: { id: req.params.id } });
  res.redirect('/admin');
});
router.get('/bookings', isAuth, isAdmin, c.bookings);
router.post('/booking/:id/status', isAuth, isAdmin, c.updateBookingStatus);
router.get('/users', isAuth, isAdmin, c.users);

module.exports = router;
