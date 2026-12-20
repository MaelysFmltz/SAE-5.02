/**
 * @file superAdminMiddleware.js
 * @description Bloque l'accès aux routes réservées au superadmin.
 * @module middlewares/superAdminMiddleware
 */

/**
 * Laisse passer uniquement le superadmin défini dans le .env
 * (SUPERADMIN_PSEUDO ou SUPERADMIN_EMAIL).
 * Répond 401 si personne n'est connecté, 403 sinon.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
function superAdminMiddleware(req, res, next) {
  try {
    // req.user est injecté par ton authMiddleware en amont
    const user = req.user;

    if (!user) {
      return res.status(401).json({ error: 'Non authentifié.' });
    }

    const superPseudo = process.env.SUPERADMIN_PSEUDO;
    const superEmail = process.env.SUPERADMIN_EMAIL;

    // Vérification de sécurité stricte par rapport au .env
    const isSuperAdmin = 
      (superPseudo && user.pseudo === superPseudo) || 
      (superEmail && user.email === superEmail);

    if (!isSuperAdmin) {
      return res.status(403).json({ error: 'Accès strictement réservé au Super Administrateur.' });
    }

    next();
  } catch (error) {
    console.error('Erreur superAdminMiddleware :', error);
    return res.status(500).json({ error: 'Erreur serveur lors de la vérification des privilèges.' });
  }
}

module.exports = superAdminMiddleware;