module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Booking', {
    status: {
      type: DataTypes.STRING,
      defaultValue: 'Booked'
    },
    amount: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    paymentStatus: {
      type: DataTypes.ENUM('pending', 'completed', 'failed'),
      defaultValue: 'pending'
    },
    transactionId: {
      type: DataTypes.STRING,
      allowNull: true
    }
  });
};
