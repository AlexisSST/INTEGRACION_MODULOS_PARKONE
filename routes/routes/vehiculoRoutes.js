const express = require("express");
const router = express.Router();
const Vehiculo = require("../../models/Vehiculo");


//Crear vehiculo con metodo POST
router.post("/", async (req, res)=>{
    try{
     const nuevoVehiculo = await Vehiculo.create(req.body);
     res.status(201).json({
        mensaje:" Vehiculo registrado correctamente",
        vehiculo: nuevovehiculo
     });
     } catch (error){
        res.status(400).json({mensaje: "Error al registrar vehiculo", error: error.message});
     }
});

//Metodo GET consulta de vehiculo con datos del dueño

router.get("/", async (req, res)=>{
    try{
        const lista = await Vehiculo.find({}).populate("cliente_id", "nombres_apellidos documento celular" );
        res.status(200).json(lista);  
    } catch (error){
        res.status(500).json({ mensaje: "Error al consultar vehiculos", error: error.mesagge});
    }
});

// Actualizar vehiculo metodo PUT
router.put("/:id", async (req,res)=>{
    try{
        const actualizado = await vehiculo.findByIdAndUpdate(req.params.id, req.body, {new: true});
       } catch (error){
        res.status(400).json({mensaje: "Error al actualizar", error:error.mesagge});
       }
});
// metodo eliminar vehiculo DELETE
router.delete("/:id", async (req, res)=>{
    try{
        await vehiculo.findByIdAndDelete(req.params.id);
        res.status(200).json({ mensaje:"vehiculo eliminado correctamente"});
    }catch (error){
        res.status(400).json({mensaje: "Error al eliminar", error: error.mesagge});
    }
});
module.exports = router;