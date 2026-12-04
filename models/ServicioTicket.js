const mongoose = require("mongoose");
const servicioTicketSchema = new mongoose.Schema(
    {
        vehiculo_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "vehiculos",
            required: true
        },
        tarifa_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "tarifas",
            required: true

        },
        parqueadero_id:{
            type: mongoose.Schema.Types.ObjectId,
            ref: "parqueaderos",
            required: true
        },
       usuario_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "usuarios",
        required: true
       },
       hora_llegada:{
        type: Date,
        default: Date.now // esta liena guarda la fecha y hora de entrada
       },
       hora_salida:{
        type: Date
       },
       total_horas:{
        type: Number,
        default:0
       },
      valor_cobrado:{
        type: Number,
        default:0
      } ,
      estado:{
        type: String,
        enum:["Activo", "Finalizado"],
        default: "Activo"
      }
    },
);
module.exports = mongoose.model("servicios_tickets", servicioTicketSchema);
