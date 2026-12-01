const mongoose = require("mongoose");

const dbURI = "mongodb+srv://profsstalexis_db_user:Millonarios25.@cluster0.olmxo7v.mongodb.net/parqueadero_db?retryWrites=true&w=majority";

const conectarBD = ()=>{
    mongoose.connect(dbURI)
    .then(() => console.log("¡Conexion exitosa a la base de datos del parqueadero!"))
    .catch((Error) => console.error("Error al conectar a MongoDB:", Error));

};
module.exports= conectarBD;
