const userModel = require('../models/userModel');
const dbInstance = require('../config/database');
const { validatePseudo, validateEmail, validatePassword } = require('../utils/validationUtils');
const { hashPassword, comparePassword } = require('../utils/passwordUtils');

// ============================================================
// PARAMÈTRES UTILISATEUR
// ============================================================

async function changePseudo(idUser, newPseudo) {
  const cleanPseudo = validatePseudo(newPseudo);

  const existing = userModel.findByPseudo(cleanPseudo);
  if (existing && existing.idUser !== idUser) {
    throw new Error('Ce pseudonyme est déjà utilisé.');
  }

  userModel.updatePseudo(idUser, cleanPseudo);
  return cleanPseudo;
}

async function changeEmail(idUser, newEmail) {
  const cleanEmail = validateEmail(newEmail);

  const existing = userModel.findByEmail(cleanEmail);
  if (existing && existing.idUser !== idUser) {
    throw new Error('Cette adresse email est déjà prise.');
  }

  userModel.updateEmail(idUser, cleanEmail);
  return cleanEmail;
}

async function changePassword(idUser, oldPassword, newPassword, confirmPassword) {
  if (!oldPassword || !newPassword || !confirmPassword) {
    throw new Error('Tous les champs de mot de passe sont requis.');
  }

  if (newPassword !== confirmPassword) {
    throw new Error('Le nouveau mot de passe et sa confirmation ne correspondent pas.');
  }

  const user = userModel.findById(idUser);
  if (!user) {
    throw new Error('Utilisateur introuvable.');
  }

  const isValid = await comparePassword(oldPassword, user.motDePasse);
  if (!isValid) {
    throw new Error('Le mot de passe actuel est incorrect.');
  }

  validatePassword(newPassword);
  const hashedPassword = await hashPassword(newPassword);
  userModel.updatePassword(idUser, hashedPassword);

  return true;
}

async function removeAccount(idUser, currentPassword) {
  if (!currentPassword) {
    throw new Error('Le mot de passe est requis pour supprimer le compte.');
  }

  const user = userModel.findById(idUser);
  if (!user) {
    throw new Error('Utilisateur introuvable.');
  }

  const isValid = await comparePassword(currentPassword, user.motDePasse);
  if (!isValid) {
    throw new Error('Mot de passe incorrect. Suppression refusée.');
  }

  userModel.deleteUser(idUser);
  return true;
}

// ============================================================
// ADMINISTRATION & MODÉRATION (STATUTS / SANCTIONS)
// ============================================================

/**
 * Liste des comptes pour le panneau d'administration.
 * Le superadmin défini dans le .env n'apparaît pas.
 * @param {import('better-sqlite3').Database} [db]
 * @returns {Object[]}
 */
function obtenirUtilisateurs(db = dbInstance) {
  const superPseudo = process.env.SUPERADMIN_PSEUDO || '';
  const superEmail = process.env.SUPERADMIN_EMAIL || '';

  return db.prepare(`
    SELECT idUser, pseudo, email, statut, role, dateInscription, dateDerniereConnexion
    FROM Utilisateur
    WHERE pseudo != ? AND email != ?
    ORDER BY idUser ASC
  `).all(superPseudo, superEmail);
}

/**
 * Change le statut d'un compte (actif, suspendu ou supprime).
 * On ne peut pas modifier son propre statut, et seul un admin
 * peut modifier le statut d'un autre admin.
 * @param {import('better-sqlite3').Database} db
 * @param {number} idUser - Compte visé.
 * @param {string} statut - actif, suspendu ou supprime.
 * @param {number|null} [idUserConnecte=null] - Personne qui fait l'action.
 * @param {string|null} [operateurRole=null] - Son rôle.
 * @returns {{succes: boolean, erreur?: string}}
 */
function modifierStatut(db = dbInstance, idUser, statut, idUserConnecte = null, operateurRole = null) {
  const statutsAutorises = ['actif', 'suspendu', 'supprime'];

  if (!statutsAutorises.includes(statut)) {
    return {
      succes: false,
      erreur: 'Statut utilisateur invalide'
    };
  }

  if (!Number.isInteger(idUser) || idUser <= 0) {
    return {
      succes: false,
      erreur: 'Identifiant utilisateur invalide'
    };
  }

  const utilisateur = db.prepare('SELECT idUser, role, statut FROM Utilisateur WHERE idUser = ?').get(idUser);
  if (!utilisateur) {
    return {
      succes: false,
      erreur: 'Utilisateur introuvable'
    };
  }

  if (idUserConnecte !== null && Number(idUserConnecte) === Number(idUser)) {
    return {
      succes: false,
      erreur: 'Un administrateur ne peut pas modifier son propre statut'
    };
  }

  if (utilisateur.role === 'admin' && !['admin', 'superadmin'].includes(operateurRole)) {
    return {
      succes: false,
      erreur: 'Seul un administrateur peut modifier le statut d’un compte administrateur'
    };
  }

  db.prepare('UPDATE Utilisateur SET statut = ? WHERE idUser = ?').run(statut, idUser);

  return {
    succes: true
  };
}

/**
 * Supprime un compte de la base. Ses publications, commentaires, messages, etc.
 * sont supprimés avec lui grâce aux clés étrangères (ON DELETE CASCADE).
 * @param {import('better-sqlite3').Database} db
 * @param {number} idUser - Compte à supprimer.
 * @param {number|null} [idUserConnecte=null] - Personne qui fait l'action (ne peut pas se supprimer elle-même).
 * @returns {{succes: boolean, erreur?: string}}
 */
function supprimerDefinitivement(db = dbInstance, idUser, idUserConnecte = null) {
  if (!Number.isInteger(idUser) || idUser <= 0) {
    return {
      succes: false,
      erreur: 'Identifiant utilisateur invalide'
    };
  }

  if (idUserConnecte !== null && Number(idUserConnecte) === Number(idUser)) {
    return {
      succes: false,
      erreur: 'Un administrateur ne peut pas modifier son propre statut'
    };
  }

  const utilisateur = db.prepare('SELECT idUser FROM Utilisateur WHERE idUser = ?').get(idUser);
  if (!utilisateur) {
    return {
      succes: false,
      erreur: 'Utilisateur introuvable'
    };
  }

  const suppression = db.transaction(() => {
    db.prepare('DELETE FROM Utilisateur WHERE idUser = ?').run(idUser);
  });

  suppression();

  return {
    succes: true
  };
}

module.exports = {
  changePseudo,
  changeEmail,
  changePassword,
  removeAccount,
  obtenirUtilisateurs,
  modifierStatut,
  supprimerDefinitivement
};