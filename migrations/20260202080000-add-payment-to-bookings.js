'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('Bookings', 'amount', {
      type: Sequelize.INTEGER,
      defaultValue: 0
    });

    await queryInterface.addColumn('Bookings', 'paymentStatus', {
      type: Sequelize.ENUM('pending', 'completed', 'failed'),
      defaultValue: 'pending'
    });

    await queryInterface.addColumn('Bookings', 'transactionId', {
      type: Sequelize.STRING,
      allowNull: true
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('Bookings', 'transactionId');
    await queryInterface.removeColumn('Bookings', 'paymentStatus');
    await queryInterface.removeColumn('Bookings', 'amount');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_Bookings_paymentStatus";');
  }
};
