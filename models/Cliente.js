const mongoose = require("mongoose");
const clienteSchema = new mongoose.Schema(
    {
        nombres_apellidos: {
            type: String,
            required: true
        },
        documento:{
            type: String,
            required: true,
            unique:true
        },
        celular:{
            type: String,
            required: true
        },
        correo:{
            type: String
        }

    },
    {
        timestamps: true,
        versionKey: false
    }
);
module.exports = mongoose.model("clientes", clienteSchema);
