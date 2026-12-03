const express = require("express");
const cors = require("cors"); // importamos Cors
const conectarBD= require ("./config/db"); //con esta linea entramos a la carpeta config
const usuarioRoutes = require("./routes/usuarioRoutes");
const parqueaderoRoutes = require("./routes/parqueaderoRoutes"); // se importa la ruta parqueadero
const clienteRoutes = require("./routes/routes/clienteRoutes"); //se importa la ruta clientes
const vehiculoRoutes = require("./routes/routes/vehiculoRoutes"); // se importa la ruta vehiculos
const tarifaRoutes = require("./routes/tarifaRoutes");// importo tarifas
const ticketRoutes = require("./routes/ticketRoutes"); // importo Tickets


const app = express();
// con la siguiente linea habilitamos la lectura del formato JSON

app.use(cors()); // Permite realizar peticiones desde el react puerto 3000
use(express.json());
conectarBD();

app.use(express.json());

//con la siguiente linea encendemos la conexion a la base de datos
conectarBD();

app.use("/api/usuarios", usuarioRoutes);
app.use("/api/parqueaderos", parqueaderoRoutes);// esta linea es para activar el prefijo del modulo 2
app.use("/api/clientes", clienteRoutes); // con esta liena activamos clientes
app.use("/api/vehiculos", vehiculoRoutes);// con esta liena activamos Vehiculos
app.use("/api/tarifas", tarifaRoutes); // se activa tarifas
app.use("/api/tickets", ticketRoutes); // se activa Tickets
//arrancamos el servidor en el puerto 3005 
app.listen(3005,()=>{
    console.log("Servidor del parqueadero corriendo en el puerto 3005");

});
