module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Destination', {
    name: DataTypes.STRING,
    location: DataTypes.STRING,
    price: DataTypes.INTEGER,
    description: DataTypes.TEXT
  });
};
