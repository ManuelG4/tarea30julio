const { Model, DataTypes } = require('sequelize');

class Estudiante extends Model {}

module.exports = (sequelize) => {
    Estudiante.init(
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            nombre: {
                type: DataTypes.STRING,
                allowNull: false
            },
            carnet: {
                type: DataTypes.STRING,
                allowNull: false
            },
            correo: {
                type: DataTypes.STRING,
                allowNull: false
            }
        },
        {
            sequelize,
            modelName: 'Estudiante',
            tableName: 'estudiantes',
            timestamps: true
        }
    );
    return Estudiante;
};
