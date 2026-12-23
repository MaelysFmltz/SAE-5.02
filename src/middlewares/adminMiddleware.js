/**
 * Middleware autorisant l'accès aux administrateurs et au superadmin virtuel.
 */
function estAdmin(user) {
    if (!user) return false;

    const isSuperAdmin =
        user.idUser === -999 ||
        user.role === 'superadmin' ||
        Boolean(process.env.SUPERADMIN_PSEUDO && user.pseudo === process.env.SUPERADMIN_PSEUDO);

    return user.role === 'admin' || isSuperAdmin;
}

function adminMiddleware(req, res, next) {
    if (estAdmin(req.user)) {
        return next();
    }

    return res.status(403).json({
        error: 'Accès réservé aux administrateurs'
    });
}

module.exports = adminMiddleware;
module.exports.estAdmin = estAdmin;