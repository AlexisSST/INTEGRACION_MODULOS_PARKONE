const mongoose = require("mongoose");
const parqueaderoSchema = new mongoose.Schema(
    {
        nombre: {
            type:String,
            required: true
        },
        direccion:{
            type: String,
            required: true
        },
        celular:{
            type: String,
            required: true
        },
        capacidad_total:{
            type: Number,
            required:true
        },
        espacios_disponibles:{
            type:Number,
            required: true
        }


    },
    {
        timestamps:true,
        versionkey: false
    }
);
    

module.exports= mongoose.model("parqueaderos", parqueaderoSchema);
