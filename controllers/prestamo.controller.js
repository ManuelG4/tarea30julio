const db = require("../models");
const Prestamo = db.getModel("Prestamo");
const Libro = db.getModel("Libro");
const Estudiante = db.getModel("Estudiante");

class PrestamoController {
  async create(req, res) {
    const { libroId, estudianteId, fechaPrestamo } = req.body;

    if (!libroId || !estudianteId || !fechaPrestamo) {
      return res.status(400).send({ message: "Todos los campos obligatorios deben ser proporcionados." });
    }

    try {
      const libro = await Libro.findByPk(libroId);

      if (!libro) {
        return res.status(404).send({ message: "Libro no encontrado." });
      }

      if (!libro.disponible) {
        return res.status(400).send({ message: "El libro no está disponible para préstamo." });
      }


      const prestamo = await Prestamo.create({
        libroId,
        estudianteId,
        fechaPrestamo,
        fechaDevolucion: null,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      await libro.update({ disponible: false });

      res.status(201).send(prestamo);
    } catch (error) {
      res.status(500).send({
        message: error.message || "Error al asignar el libro."
      });
    }
  }
  async findByEstudiante(req, res) {
    const estudianteId = req.params.id;

    try {
      const prestamos = await Prestamo.findAll({
        where: { estudianteId },
        include: [{ model: Libro }]
      });

      res.send(prestamos);
    } catch (error) {
      res.status(500).send({
        message: "Error al obtener los préstamos del estudiante con id=" + estudianteId
      });
    }
  }

  async marcarDevuelto(req, res) {
    const id = req.params.id;
    const { fechaDevolucion } = req.body;

    if (!fechaDevolucion) {
      return res.status(400).send({ message: "Debe proporcionar la fecha de devolución." });
    }

    try {
      const prestamo = await Prestamo.findByPk(id);

      if (!prestamo) {
        return res.status(404).send({ message: `Préstamo con id=${id} no encontrado.` });
      }
      prestamo.fechaDevolucion = fechaDevolucion;
      await prestamo.save();


      const libro = await Libro.findByPk(prestamo.libroId);
      if (libro) {
        await libro.update({ disponible: true });
      }

      res.send({ message: "Libro devuelto exitosamente.", prestamo });
    } catch (error) {
      res.status(500).send({
        message: "Error al marcar como devuelto el préstamo con id=" + id
      });
    }
  }

  async findAll(req, res) {
    try {
      const prestamos = await Prestamo.findAll({
        include: [
          { model: Libro },
          { model: Estudiante }
        ]
      });

      res.send(prestamos);
    } catch (error) {
      res.status(500).send({
        message: error.message || "Error al obtener la lista de préstamos."
      });
    }
  }
}

module.exports = PrestamoController;
