const express = require("express");
const EstudianteController = require("../controllers/estudiante.controller.js");

class EstudianteRoutes {
  constructor(app) {
    this.router = express.Router();
    this.controller = new EstudianteController();
    this.registerRoutes();
    app.use("/api/student", this.router);
  }

  registerRoutes() {
    this.router.post("/create/", this.controller.create.bind(this.controller));
    this.router.get("/findAll/", this.controller.findAll.bind(this.controller));
    this.router.get("/:id/", this.controller.findOne.bind(this.controller));
    this.router.put("/:id/", this.controller.update.bind(this.controller));
    this.router.delete("/:id/", this.controller.delete.bind(this.controller));
    this.router.delete("/delete/", this.controller.deleteAll.bind(this.controller));
  }
}

module.exports = EstudianteRoutes;
