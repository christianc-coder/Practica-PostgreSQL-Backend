const app = require("./src/index");
const port = 5000;

app.listen(port, () => {
    console.log("Servidor corriendo puerto: 5000, http://localhost:5000/");
});