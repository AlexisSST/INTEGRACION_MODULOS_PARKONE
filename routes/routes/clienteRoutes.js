const express = require("express");
const router = express.Router();
const Cliente = require("../../models/Cliente");

// en la siguinetes lineas de codigo creare los modelos Post, Get, Put, Delete
 router.post("/", async (req, res) => {
    try{
        const nuevoCliente = await Cliente.create(req.body);
        res.status(201).json({
            mensaje: "Cliente resgistrado correctamente",
            cliente: nuevoCliente
        });
        }catch (error){
            res.status(400).json({
                mensaje: "Error al registrar cliente", error: error.message});
            }
 });

 // metodo GET
 router.get("/", async (req, res)=> {
    try{
        const lista = await Cliente.find({});
res.status(200).json(lista);
}catch (error) {
 res.status(500).json({ mensaje:"Error al consultar clientes", error: error.message}); 
 }
 });

 // metodo PUT
 router.put("/:id", async (req, res)=> {
    try{
        const actualizado = await Cliente.findByIdAndUpdate(req.params.id, req.body,{ new:true});
        res.status(200).json({ mensaje:"Cliente actulizado", cliente: actualizado });
     } catch(error){
        res.status(400).json({mensaje:"Error al actualizar", error: error.message});
    }
 });

 //Metodo DELETE
 router.delete(":id", async (req, res)=> {
    try{
        await Cliente.findByIdAndUpdateDelete(re.params.id);
        res.status(200).json({mensaje: "Cliente eliminado correctamente"});
     } catch(error){
        res.status(400).json({mensaje: "Error al eliminar", error: error.message});
     }
 });
 module.exports = router;
