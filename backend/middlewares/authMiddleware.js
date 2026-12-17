const jwt = require('jsonwebtoken');

function validarToken(req, res, next) {
    // Los datos del token viajan en el header
    let token = req.headers.authorization;

    // Chequeamos si se paso el token
    if (!token) {
        return res.status(401).json({
            msg: 'No se paso el token'
        });
    }

    // Separamos el prefijo Bearer del token
    const partes = token.split(' ');
    if (partes.length === 2 && partes[0] === 'Bearer') {
        token = partes[1];
    }

    jwt.verify(token, process.env.JWT_SECRET, (error, decoded) => {
        if (error) {
            return res.status(403).json({
                msg: 'Token invalido o expirado'
            });
        }

        // Guardo el ID del usuario logueado en la request
        req.userId = decoded.userId;
        next();
    });
}

module.exports = { validarToken };
