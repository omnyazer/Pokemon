const { DataTypes } = require('sequelize');

module.exports = (sequelize) =>
  sequelize.define('User', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: {
        msg: "Le nom d'utilisateur est deja pris.",
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });
