const { Destination, Booking } = require('../models');

exports.home = async (req, res) => {
  const destinations = await Destination.findAll();
  res.render('user/home', { destinations, user: req.session.user });
};

exports.book = async (req, res) => {
  await Booking.create({
    UserId: req.session.user.id,
    DestinationId: req.params.id
  });
  res.redirect('/');
};

exports.myBookings = async (req, res) => {
  const bookings = await Booking.findAll({
    where: { UserId: req.session.user.id },
    include: Destination
  });
  res.render('user/my-bookings', { bookings, user: req.session.user });
};

exports.cancel = async (req, res) => {
  await Booking.destroy({ where: { id: req.params.id } });
  res.redirect('/');
};
