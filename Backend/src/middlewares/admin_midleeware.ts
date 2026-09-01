const AppError = require("../utils/classError");
const adminMiddleware = (req: any, res: any, next: any) => {

    if (req.user.role !== "admin") {
        throw new AppError("No tiene permisos de administrador", 403);
    };
    next();
};

module.exports = {
    adminMiddleware,
}