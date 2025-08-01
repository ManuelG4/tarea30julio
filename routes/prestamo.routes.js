const express = require("express");
const PrestamoController = require("../controllers/prestamo.controller.js");

class PrestamoRoutes {
  constructor(app) {
    this.router = express.Router();
    this.controller = new PrestamoController();
    this.registerRoutes();
    app.use("/api/prestamos", this.router); 
  }

  registerRoutes() {
    this.router.post("/", this.controller.create.bind(this.controller));

    this.router.get("/", this.controller.findAll.bind(this.controller));

    this.router.get("/estudiante/:id", this.controller.findByEstudiante.bind(this.controller));

    this.router.put("/:id", this.controller.marcarDevuelto.bind(this.controller));
  }
}

module.exports = PrestamoRoutes;
