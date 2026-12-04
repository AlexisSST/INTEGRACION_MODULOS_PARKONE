const express= require("express");
const router = express.Router();
const Usuario = require("../models/Usuario"); // Con esta linea subimos un nivel (...) y entramosa models

//con la siguiente linea vamoa a registrar un isario (con el metodo POST: http://localhost:3005/api/usuarios/registro)
router.post("/registro", async (req,res) =>{
    try{
        const nuevoUsuario = await Usuario.create(req.body);
        res.status(201).json({
            mensaje:"Usuario registrado satisfactoriamente",
            usuario:nuevoUsuario
        });
    }catch (error){
        res.status(400).json({mensaje:"Error al registrar el usuario", error: error.message});
        }
});

// en las siguiente linea crearemos el inicio de sesion  / LOGIN (POST: http://Localhost:3005/api/usuarios/Login)
router.post("/login", async (req, res) =>{
    try{
const{ correo, password}= req.body;
const usuarioEncontrado= await Usuario.findOne({correo, password});

if (usuarioEncontrado){
    res.status(200).json({
        mensaje: "autenticacion satisfactoria ",
        rol:usuarioEncontrado.rol,
        usuario:usuarioEncontrado.nombres_apellidos

    });
} else{
    res.status(401).json({
        mensaje:"Error en la autenticacion: correo o contraseña incorrecta"
        });
}
    }catch(error){
        res.status(500).json({mensaje: "Error en el servidor", error: error.message});
    }
    });
// En la siguiente linea se crea la consulta de todos los usuarios( metodo GET)
router.get("/", async (req, res)=>{
    try{
        const lista= await Usuario.find({});
        res.status(200).json(lista);
        }catch (error){
            res.status(500).json({mensaje:"Error al consultar", error: error.message});
        }
        });
        // 4. ACTUALIZAR USUARIO POR ID (PUT: http://localhost:3005/api/usuarios/:id)
router.put("/:id", async (req, res) => {
    try {
        const actualizado = await Usuario.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json({ mensaje: "Usuario actualizado", usuario: actualizado });
    } catch (error) {
        res.status(400).json({ mensaje: "Error al actualizar", error: error.message });
    }
});

// 5. ELIMINAR USUARIO POR ID (DELETE: http://localhost:3005/api/usuarios/:id)
router.delete("/:id", async (req, res) => {
    try {
        await Usuario.findByIdAndDelete(req.params.id);
        res.status(200).json({ mensaje: "Usuario eliminado correctamente" });
    } catch (error) {
        res.status(400).json({ mensaje: "Error al eliminar", error: error.message });
    }
});

module.exports= router;

