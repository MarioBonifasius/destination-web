const { Destination, Booking, User } = require('../models');

exports.dashboard = async (req, res) => {
  const destinations = await Destination.findAll();
  res.render('admin/dashboard', { destinations, user: req.session.user });
};

exports.createDestination = async (req, res) => {
  await Destination.create(req.body);
  res.redirect('/admin');
};

exports.bookings = async (req, res) => {
  const bookings = await Booking.findAll({ include: [User, Destination] });
  res.render('admin/bookings', { bookings, user: req.session.user });
};
exports.updateBookingStatus = async (req, res) => {
  const booking = await Booking.findByPk(req.params.id);
    if (booking) {
        booking.status = req.body.status;
        await booking.save();
    }
    res.redirect('/admin/bookings');
};

exports.users = async (req, res) => {
  const users = await User.findAll();
  res.render('admin/users', { users, user: req.session.user });
};