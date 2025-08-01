const express= require('express')
const LibroController=require("../controllers/libro.controller.js");
class LibroRoutes{
    constructor(app){
        this.router=express.Router();
        this.controller=new LibroController();
        this.registerRoutes();
        app.use("/app/books",this.router);
    }
    registerRoutes(){
        this.router.post("/create/", this.controller.create);
        this.router.get("/findAll/", this.controller.findAll);
        this.router.get("/:id/", this.controller.findOne);
        this.router.put("/:id/", this.controller.update);
        this.router.delete("/:id/", this.controller.delete);
        this.router.delete("/delete/", this.controller.deleteAll);
    }
}
module.exports=LibroRoutes;