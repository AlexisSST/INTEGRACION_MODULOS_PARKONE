const express = require("express");
const router = express.Router();
const Parqueadero = require("../models/Parqueadero");

//En la siguiente linea se creara el metodo POST para localhost
router.post("/",async (req, res)=>{
    try{
        const nuevoParqueadero = await Parqueadero.create(req.body);
        res.status(201).json({
            mensaje: "Parqueadero registrado correctamente",
            parqueadero: nuevoParqueadero
        });

    }catch (error){
        res.status(400).json({mensaje: "Error al crear parqueadero", error: error.message});

    }
});

//en la siguiente linea creamos el metodo GET para localhost
router.get("/", async(req, res) =>{
    try{
        const lista = await Parqueadero.find({});
        res.status(200).json(lista);
    } catch (error){
        res.status(500).json({ mensaje: "Error al consultar", error: error.message});

    }
});
// con la siguientes lineas creamos el mertodo PUT en localhoost
router.put("/:id", async(req, res)=> {
    try{
        const actualizado = await Parqueadero.findByIdAndUpdate(
            req.params.id,
            req. body,
            {new: true}// esta linea devuelve el documento modificado
            );
            res.status(200).json({
                mensaje:"Parqueadero actualizado",
                parqueadero: actualizado
            });
        }catch (error){
        res.status(400).json({ mensaje: "Error al actualizar", error: error.message});

        }
});

// en la siguientes lineas de codigo se crea el metodo DELET 
router.delete("/:id", async (req, res)=> {
    try{
       await Parqueadero.findByIdAndDelete(req.params.id);
        res.status(200).json({ mensaje:"Parqueadro eliminado correctamente"});
    }catch (error){
        res.status(200).json({ mensaje: "Error al eliminar", error:error.message});

    }
});
module.exports = router;
