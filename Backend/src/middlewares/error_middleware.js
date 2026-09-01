const errorMiddleware = (err, req, res, next) => {
    if (err.issues) {
        const message = err.issues.map((is) => is.message).join(" y ");
        console.error("zod error: ", message);
        return res.status(400).json({ message });
    }

    console.log("====== Error y Ubicacion ======== ")
    console.error("error general: ", err.stack);
    console.log("=================================")
    return res.status(err.status || 500).json({ message: err.message || "Falla del lado del servidor" });
}

module.exports = errorMiddleware;
