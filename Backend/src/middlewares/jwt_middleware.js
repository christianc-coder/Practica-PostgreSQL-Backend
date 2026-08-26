const JWT = require('jsonwebtoken');
require('dotenv').config

const verifyJWT = (req, res, next) => {
    const header = req.headers['authorization'];
    const token = header?.startsWith('Bearer ')?header.slice(7) : null;
    if (!token) {
        return res.status(401).send('Se necesita token!');
    }

    JWT.verify(
        token,
        process.env.KEY_jwt,
        (err, decoded) => {
            if (err) {
                res.status(401).send('Token Invalido');
            }
            console.log(decoded);
            req.user = decoded;
            next()
        }
    );

}

module.exports = {
    verifyJWT
}