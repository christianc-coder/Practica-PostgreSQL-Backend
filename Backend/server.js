const app = require("./src/index").aplicacion;
const port = 5000;

app.listen(port, () => {
    console.log("Servidor corriendo puerto: 5000, http://localhost:5000/");
});