const mongoose= require("mongoose");
const usuarioSchema = new mongoose.Schema(
{
        nombres_apellidos:{
            type:String,
            required:true
        },
        documento:{
            type:String,
            required: true,
            unique:true // con esta linea evitamos que se registren dos o mas personas con la misma cedula

        },
        celular:{
            type:String
        },
        correo:{
            type:String,
            required:true,
            unique:true // este sera el usuario para iniciar sesion 
        },
        password:{
            type:String,
            required:true
        },
        rol:{
            type:String,
            enum:["Administrador", "Operador"], // esta linea se crea para que el espacio solo acepte estos dos valores
            default:"Operador"
        }
},
{
    timestamps:true,
    versionKey:false
}

);
module.exports=mongoose.model("usuarios", usuarioSchema);
