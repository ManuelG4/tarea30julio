const db = require("../models");
const Estudiante = db.getModel("Estudiante");
const { Op } = db.Sequelize;

class EstudianteController {
  async create(req, res) {
    if (!req.body.nombre || !req.body.carnet || !req.body.correo) {
      return res.status(400).send({ message: "Faltan campos obligatorios." });
    }

    const estudiante = {
      nombre: req.body.nombre,
      carnet: req.body.carnet,
      correo: req.body.correo,
      createdAt: req.body.createdAt || new Date(),
      updatedAt: req.body.updatedAt || new Date()
    };

    try {
      const data = await Estudiante.create(estudiante);
      res.send(data);
    } catch (err) {
      res.status(500).send({
        message: err.message || "Ocurrió un error al crear el estudiante."
      });
    }
  }

  async findAll(req, res) {
    const nombre = req.query.nombre;
    const condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

    try {
      const data = await Estudiante.findAll({ where: condition });
      res.send(data);
    } catch (err) {
      res.status(500).send({
        message: err.message || "Ocurrió un error al obtener los estudiantes."
      });
    }
  }

  async findOne(req, res) {
    const id = req.params.id;

    try {
      const data = await Estudiante.findByPk(id);
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({ message: `Estudiante con id=${id} no encontrado.` });
      }
    } catch (err) {
      res.status(500).send({
        message: "Error al obtener el estudiante con id=" + id
      });
    }
  }

  async update(req, res) {
    const id = req.params.id;

    try {
      const [updated] = await Estudiante.update(req.body, { where: { id } });

      if (updated === 1) {
        res.send({ message: "Estudiante actualizado exitosamente." });
      } else {
        res.send({
          message: `No se pudo actualizar el estudiante con id=${id}. Puede que no exista o que la solicitud esté vacía.`
        });
      }
    } catch (err) {
      res.status(500).send({
        message: "Error al actualizar el estudiante con id=" + id
      });
    }
  }

  async delete(req, res) {
    const id = req.params.id;

    try {
      const deleted = await Estudiante.destroy({ where: { id } });

      if (deleted === 1) {
        res.send({ message: "Estudiante eliminado exitosamente." });
      } else {
        res.send({
          message: `No se pudo eliminar el estudiante con id=${id}. No encontrado.`
        });
      }
    } catch (err) {
      res.status(500).send({
        message: "No se pudo eliminar el estudiante con id=" + id
      });
    }
  }

  async deleteAll(req, res) {
    try {
      const count = await Estudiante.destroy({ where: {}, truncate: false });
      res.send({ message: `${count} estudiantes eliminados exitosamente.` });
    } catch (err) {
      res.status(500).send({
        message: err.message || "Ocurrió un error al eliminar todos los estudiantes."
      });
    }
  }
}

module.exports = EstudianteController;
