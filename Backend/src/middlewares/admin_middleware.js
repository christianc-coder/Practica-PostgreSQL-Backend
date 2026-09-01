const AppError = require("../utils/classError")

const adminMiddleware = (req, res, next) => {
    if (req.user.role !=="admin") {
        throw AppError("No tiene permisos de administrador", 403)
    }
    next()
};

 module.exports = adminMiddleware