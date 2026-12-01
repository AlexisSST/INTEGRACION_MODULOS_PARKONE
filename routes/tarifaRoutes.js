const express = require("express");
const router = express.Router();
const Tarifa = require("../models/Tarifa");

// creamos el metodo POST para tarifa
router.post("/", async (req, res) => {
    try {
        const nuevaTarifa = await Tarifa.create(req.body);
        res.status(201).json({
            mensaje: "Tarifa registrada correctamente",
            tarifa: nuevaTarifa
        });
    } catch (error) {
        res.status(400).json({ mensaje: "Error al crear tarifa", error: error.message });
    }
});

//Se crea le metodo GET para tarifas
router.get("/", async (req, res) => {
    try {
        const lista = await Tarifa.find({});
        res.status(200).json(lista);
    } catch (error) {
        res.status(500).json({ mensaje: "Error al consultar tarifas", error: error.message });
    }
});

// en la siguiente linea se crea el metodo PUT tarifas
router.put("/:id", async (req, res) => {
    try {
        const actualizada = await Tarifa.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json({ mensaje: "Tarifa actualizada", tarifa: actualizada });
    } catch (error) {
        res.status(400).json({ mensaje: "Error al actualizar", error: error.message });
    }
});

//en la siguiente linea el metodo DELETE tarifas

router.delete("/:id", async (req, res) => {
    try {
        await Tarifa.findByIdAndDelete(req.params.id);
        res.status(200).json({ mensaje: "Tarifa eliminada correctamente" });
    } catch (error) {
        res.status(400).json({ mensaje: "Error al eliminar", error: error.message });
    }
});

module.exports = router;