const { Model, DataTypes } = require('sequelize');

class Libro extends Model {}

module.exports = (sequelize) => {
    Libro.init(
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            titulo: {
                type: DataTypes.STRING,
                allowNull: false
            },
            autor: {
                type: DataTypes.STRING,
                allowNull: false
            },
            anioPublicacion: {
                type: DataTypes.INTEGER,
                allowNull: false
            },
            genero: {
                type: DataTypes.STRING,
                allowNull: false
            },
            disponible: {
                type: DataTypes.BOOLEAN,
                defaultValue: true
            }
        },
        {
            sequelize,
            modelName: 'Libro',
            tableName: 'libros',
            timestamps: true
        }
    );
    return Libro;
};
