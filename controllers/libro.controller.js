const db = require("../models");
const Libro = db.getModel("Libro");
const { Op } = db.Sequelize;

class LibroController {
  async create(req, res) {
    const { titulo, autor, anioPublicacion, genero, disponible } = req.body;

    if (!titulo || !autor || !anioPublicacion || !genero) {
      return res.status(400).send({ message: "Todos los campos obligatorios deben ser llenados." });
    }

    try {
      const libro = await Libro.create({
        titulo,
        autor,
        anioPublicacion,
        genero,
        disponible: disponible ?? true,
        createdAt: new Date(),
        updatedAt: new Date()
      });

      res.status(201).send(libro);
    } catch (error) {
      res.status(500).send({
        message: error.message || "Error al crear el libro."
      });
    }
  }

  async findAll(req, res) {
    const titulo = req.query.titulo;
    const condition = titulo ? { titulo: { [Op.iLike]: `%${titulo}%` } } : null;

    try {
      const libros = await Libro.findAll({ where: condition });
      res.send(libros);
    } catch (error) {
      res.status(500).send({
        message: error.message || "Error al obtener los libros."
      });
    }
  }

  async findOne(req, res) {
    const id = req.params.id;

    try {
      const libro = await Libro.findByPk(id);
      if (!libro) {
        return res.status(404).send({ message: `No se encontró el libro con id=${id}` });
      }
      res.send(libro);
    } catch (error) {
      res.status(500).send({
        message: "Error al obtener el libro con id=" + id
      });
    }
  }

  async update(req, res) {
    const id = req.params.id;

    try {
      const [updated] = await Libro.update(req.body, { where: { id } });

      if (updated === 1) {
        res.send({ message: "Libro actualizado exitosamente." });
      } else {
        res.status(404).send({ message: `No se pudo actualizar el libro con id=${id}.` });
      }
    } catch (error) {
      res.status(500).send({
        message: "Error al actualizar el libro con id=" + id
      });
    }
  }

  async delete(req, res) {
    const id = req.params.id;

    try {
      const deleted = await Libro.destroy({ where: { id } });

      if (deleted === 1) {
        res.send({ message: "Libro eliminado exitosamente." });
      } else {
        res.status(404).send({ message: `No se encontró el libro con id=${id}.` });
      }
    } catch (error) {
      res.status(500).send({
        message: "No se pudo eliminar el libro con id=" + id
      });
    }
  }

  async deleteAll(req, res) {
    try {
      const count = await Libro.destroy({ where: {}, truncate: false });
      res.send({ message: `${count} libros eliminados correctamente.` });
    } catch (error) {
      res.status(500).send({
        message: error.message || "Ocurrió un error al eliminar todos los libros."
      });
    }
  }
}

module.exports = LibroController;
