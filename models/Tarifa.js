const mongoose = require ("mongoose");

const tarifaSchema = new  mongoose.Schema(
    {
        tipo_vehiculo: {
            type: String,
            enum: ["Carro", "Moto", "Bicicleta"],
            required: true
        },
        modalidad:{
            type:String,
            enum: ["Hora", "Dia","mensualidad",],
          required: true
            
            },
          valor_tarifa:{
            type:Number,
            required: true
          }  
    },
    {
        timestamps: true,
        versionKey: false
    }
);
module.exports = mongoose.model("tarifas", tarifaSchema);