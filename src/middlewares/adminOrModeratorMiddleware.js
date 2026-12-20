/**
 * @file adminOrModeratorMiddleware.js
 * @description Bloque l'accès aux routes de modération.
 * @module middlewares/adminOrModeratorMiddleware
 */

/**
 * Laisse passer les modérateurs, les admins et le superadmin, sinon répond 403.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
function adminOrModeratorMiddleware(req, res, next) {
    if (
        !req.user ||
        !['admin', 'moderator', 'superadmin'].includes(req.user.role)
    ) {
        return res.status(403).json({
            error: 'Accès réservé aux administrateurs et modérateurs'
        });
    }

    next();
}

module.exports = adminOrModeratorMiddleware;