const { Model, DataTypes } = require('sequelize');

class Prestamo extends Model {}

module.exports = (sequelize) => {
    Prestamo.init(
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            libroId: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'libros',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },
            estudianteId: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'estudiantes',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },
            fechaPrestamo: {
                type: DataTypes.DATEONLY,
                allowNull: false
            },
            fechaDevolucion: {
                type: DataTypes.DATEONLY,
                allowNull: true
            }
        },
        {
            sequelize,
            modelName: 'Prestamo',
            tableName: 'prestamos',
            timestamps: true
        }
    );

    return Prestamo;
};
