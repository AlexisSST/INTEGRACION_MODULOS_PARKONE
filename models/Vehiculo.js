const mongoose = require("mongoose");
const vehiculoSchema = new mongoose.Schema(
    {
        placa: {
            type: String,
            required: true,
            unique: true,
            uppercase: true //esta liena convierte la placa a Mayucula
          },
          tipo_vehiculo:{
            type: String,
            enum: ["Carro","Moto", "Bicicleta"],
            required: true
          },
          marca_color:{
            type: String
          },
          cliente_id:{
            type: mongoose.Schema.Types.ObjectId,
            ref: "clientes", //Esta liena enlasa directo con el modelo cliente
            required: true
          }
    },
    {
        timestamps: true,
        versionKey: false

    }
);
module.exports = mongoose.model("vehiculos", vehiculoSchema);
