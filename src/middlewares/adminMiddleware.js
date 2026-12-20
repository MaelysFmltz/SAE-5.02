/**
 * @file adminMiddleware.js
 * @description Bloque l'accès aux routes réservées aux administrateurs.
 * @module middlewares/adminMiddleware
 */

/**
 * Laisse passer les admins et le superadmin, sinon répond 403.
 * Le superadmin est reconnu par l'id -999, le rôle superadmin
 * ou le pseudo défini dans le .env.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
function adminMiddleware(req, res, next) {
    const user = req.user;

    if (!user) {
        return res.status(403).json({ error: 'Accès réservé aux administrateurs' });
    }

    const isSuperAdmin = 
        user.idUser === -999 || 
        user.role === 'superadmin' ||
        (process.env.SUPERADMIN_PSEUDO && user.pseudo === process.env.SUPERADMIN_PSEUDO);

    if (user.role === 'admin' || isSuperAdmin) {
        return next();
    }

    return res.status(403).json({
        error: 'Accès réservé aux administrateurs'
    });
}

module.exports = adminMiddleware;