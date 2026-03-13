const { DataTypes } = require('sequelize');

module.exports = (sequelize) =>
  sequelize.define(
    'Pokemon',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: {
            msg: 'Le nom du pokemon ne doit pas etre vide.',
          },
          notNull: {
            msg: 'Le nom du pokemon est une propriete requise.',
          },
        },
      },
      hp: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          isInt: {
            msg: 'Utilisez uniquement des nombres entiers pour les points de vie.',
          },
          min: {
            args: [0],
            msg: 'Les points de vie doivent etre superieurs ou egaux a 0.',
          },
          max: {
            args: [999],
            msg: 'Les points de vie doivent etre inferieurs ou egaux a 999.',
          },
          notNull: {
            msg: 'Les points de vie ne doivent pas etre null / doivent toujours contenir une valeur.',
          },
        },
      },
      cp: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          isInt: {
            msg: 'Utilisez uniquement des nombres entiers pour les points de degats.',
          },
          min: {
            args: [0],
            msg: 'Les points de degats doivent etre superieurs ou egaux a 0.',
          },
          max: {
            args: [99],
            msg: 'Les points de degats doivent etre inferieurs ou egaux a 99.',
          },
          notNull: {
            msg: 'Les points de degats ne doivent pas etre null / doivent toujours contenir une valeur.',
          },
        },
      },
      picture: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      types: {
        type: DataTypes.STRING,
        allowNull: false,
        get() {
          const value = this.getDataValue('types');
          return value ? value.split(',') : [];
        },
        set(types) {
          this.setDataValue('types', Array.isArray(types) ? types.join(',') : types);
        },
      },
    },
    {
      timestamps: true,
      createdAt: 'created',
      updatedAt: false,
    }
  );
