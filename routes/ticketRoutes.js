const express = require("express");
const router = express.Router();
const ServicioTicket = require("../models/ServicioTicket");
const Tarifa = require("../models/Tarifa");

// se crea el metodo POST para ticket

router.post("/entrada", async (req, res) => {
    try {
        const nuevoTicket = await ServicioTicket.create(req.body);
        res.status(201).json({
            mensaje: "Ticket de entrada generado satisfactoriamente",
            ticket: nuevoTicket
        });
    } catch (error) {
        res.status(400).json({ mensaje: "Error al generar ticket de entrada", error: error.message });
    }
});

// se crea le metodo PUT para ticket
router.put("/salida/:id", async (req, res) => {
    try {
        const ticket = await ServicioTicket.findById(req.params.id);
        if (!ticket) {
            return res.status(404).json({ mensaje: "Ticket no encontrado" });
        }

        const tarifa = await Tarifa.findById(ticket.tarifa_id);
        const horaSalida = new Date();
        
        // En esta linea Calculamos la diferencia en horas (mínimo se cobra 1 hora o fracción)
        const diferenciaMs = horaSalida - ticket.hora_llegada;
        const horasCalculadas = Math.max(1, Math.ceil(diferenciaMs / (1000 * 60 * 60)));
        const totalPagar = horasCalculadas * tarifa.valor_tarifa;

        ticket.hora_salida = horaSalida;
        ticket.total_horas = horasCalculadas;
        ticket.valor_cobrado = totalPagar;
        ticket.estado = "Finalizado";

        await ticket.save();

        res.status(200).json({
            mensaje: "Salida registrada y cobro liquidado",
            ticket: ticket
        });
    } catch (error) {
        res.status(400).json({ mensaje: "Error al registrar salida", error: error.message });
    }
});

//Creo el metodo get para Ticket
router.get("/", async (req, res) => {
    try {
        const lista = await ServicioTicket.find({})
            .populate("vehiculo_id", "placa tipo_vehiculo")
            .populate("tarifa_id", "modalidad valor_tarifa")
            .populate("parqueadero_id", "nombre")
            .populate("usuario_id", "nombres_apellidos rol");
        res.status(200).json(lista);
    } catch (error) {
        res.status(500).json({ mensaje: "Error al consultar tickets", error: error.message });
    }
});

module.exports = router;