const Sequelize = require('sequelize');
const dbConfig = require('../config/db.config.js');

class Database {
  constructor() {
    this._sequelize = new Sequelize(
      dbConfig.DB,
      dbConfig.USER,
      dbConfig.PASSWORD,
      {
        host: dbConfig.HOST,
        port: dbConfig.PORT,
        dialect: dbConfig.dialect,
        pool: dbConfig.pool,
        dialectOptions: {
          ssl: {
            require: true,
            rejectUnauthorized: false
          }
        },
        logging: false
      }
    );

    this.Sequelize = Sequelize;
    this.models = {};

    this._loadModels();
    this._applyAssociations();
  }

  _loadModels() {
    const sequelize = this._sequelize;
    const DataTypes = Sequelize.DataTypes;

    // Carga de modelos
    this.models.Libro = require('./libro.model.js')(sequelize, DataTypes);
    this.models.Estudiante = require('./estudiante.model.js')(sequelize, DataTypes);
    this.models.Prestamo = require('./prestamo.model.js')(sequelize, DataTypes);
  }

  _applyAssociations() {
    const { Libro, Estudiante, Prestamo } = this.models;

    // Relaciones entre Prestamo, Libro y Estudiante
    Libro.hasMany(Prestamo, { foreignKey: 'libroId' });
    Estudiante.hasMany(Prestamo, { foreignKey: 'estudianteId' });
    Prestamo.belongsTo(Libro, { foreignKey: 'libroId' });
    Prestamo.belongsTo(Estudiante, { foreignKey: 'estudianteId' });

  }

  get sequelize() {
    return this._sequelize;
  }

  getModel(name) {
    return this.models[name];
  }
}

module.exports = new Database();
