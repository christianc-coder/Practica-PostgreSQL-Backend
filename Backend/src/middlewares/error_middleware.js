const errorMiddleware = (err, req, res, next) => {
    if (err.issues) {
        console.error("zod error: ", err.issues.map((is) => (is.message)).join(" y "));
        return res.status(400).send(err.issues.map((is) => (is.message)).join(" y "));
    }
    console.error("error general: ", err);
    return res.status(err.status || 500).send(err.message || "Falla del lado del servidor");

}

module.exports = errorMiddleware;
