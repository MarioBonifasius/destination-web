const { Destination, Booking } = require('../models');

exports.home = async (req, res) => {
  const destinations = await Destination.findAll();
  res.render('user/home', { destinations, user: req.session.user });
};

exports.book = async (req, res) => {
  try {
    const destination = await Destination.findByPk(req.params.id);
    if (!destination) return res.status(404).send('Destinasi tidak ditemukan');

    const booking = await Booking.create({
      UserId: req.session.user.id,
      DestinationId: req.params.id,
      amount: destination.price,
      paymentStatus: 'pending'
    });
    res.redirect(`/payment/${booking.id}`);
  } catch (err) {
    console.error('Booking error:', err);
    res.status(500).send('Terjadi kesalahan saat membuat pesanan');
  }
};

exports.payment = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id, {
      include: [{ model: require('../models').Destination }]
    });
    if (!booking) return res.status(404).send('Pesanan tidak ditemukan');
    if (booking.UserId !== req.session.user.id) return res.status(403).send('Akses ditolak');

    res.render('user/payment', { booking, user: req.session.user });
  } catch (err) {
    console.error('Payment error:', err);
    res.status(500).send('Terjadi kesalahan');
  }
};

exports.processPayment = async (req, res) => {
  try {
    const { bookingId, paymentMethod } = req.body;
    const booking = await Booking.findByPk(bookingId);

    if (!booking) return res.status(404).json({ error: 'Pesanan tidak ditemukan' });
    if (booking.UserId !== req.session.user.id) return res.status(403).json({ error: 'Akses ditolak' });

    // Simulate payment processing
    const isSuccess = Math.random() > 0.2; // 80% success rate for demo
    
    if (isSuccess) {
      booking.paymentStatus = 'completed';
      booking.transactionId = `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      await booking.save();
      return res.json({ success: true, message: 'Pembayaran berhasil!' });
    } else {
      booking.paymentStatus = 'failed';
      await booking.save();
      return res.json({ success: false, message: 'Pembayaran gagal. Silahkan coba lagi.' });
    }
  } catch (err) {
    console.error('Payment processing error:', err);
    res.status(500).json({ error: 'Terjadi kesalahan saat memproses pembayaran' });
  }
};

exports.myBookings = async (req, res) => {
  const bookings = await Booking.findAll({
    where: { UserId: req.session.user.id },
    include: require('../models').Destination
  });
  res.render('user/my-bookings', { bookings, user: req.session.user });
};

exports.cancel = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).send('Pesanan tidak ditemukan');
    if (booking.UserId !== req.session.user.id) return res.status(403).send('Akses ditolak');
    
    // Only allow cancellation if payment is not completed
    if (booking.paymentStatus === 'completed') {
      return res.status(400).send('Tidak bisa membatalkan pesanan yang sudah dibayar');
    }

    await booking.destroy();
    res.redirect('/my-bookings');
  } catch (err) {
    console.error('Cancel error:', err);
    res.status(500).send('Terjadi kesalahan');
  }
};
