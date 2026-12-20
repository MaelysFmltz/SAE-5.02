require('dotenv').config();

const express = require('express');
const path = require('path');
const fs = require('fs/promises');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');

// Imports des routes et services
const authRoutes = require('./routes/authRoutes');
const postRoutes = require('./routes/postRoutes');
const publicationRoutes = require('./routes/publicationRoutes');
const commentRoutes = require('./routes/commentRoutes');
const friendshipRoutes = require('./routes/friendshipRoutes');
const profileRoutes = require('./routes/profileRoutes');
const userRoutes = require('./routes/userRoutes');
const searchRoutes = require('./routes/searchRoutes');
const reportRoutes = require('./routes/reportRoutes');
const adminRoutes = require('./routes/adminRoutes');
const conversationRoutes = require('./routes/conversationRoutes');
const messageRoutes = require('./routes/messageRoutes');
const blockRoutes = require('./routes/blockRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const notificationService = require('./services/notificationService');
const commentController = require('./controllers/commentController');
const authMiddleware = require('./middlewares/authMiddleware');
const adminOrModeratorMiddleware = require('./middlewares/adminOrModeratorMiddleware');
const superAdminMiddleware = require('./middlewares/superAdminMiddleware');
const profileService = require('./services/profileService');
const friendshipModel = require('./models/friendshipModel');
const conversationService = require('./services/conversationService');
const messageService = require('./services/messageService');
const postService = require('./services/postService');
const blockService = require('./services/blockService');
const db = require('./config/database');
const { linkifyHashtags } = require('./utils/hashtagUtils');

const app = express();

// 1. Moteur de templates EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));

// 2. Middlewares globaux
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, '../public')));

// Documentation Docusaurus, générée dans documentation/build par `npm run docs:build`
// et servie sur /docs (liens « Aide » de la page Paramètres).
const docsBuildPath = path.join(__dirname, '../documentation/build');
app.use('/docs', express.static(docsBuildPath));
app.use('/docs', (req, res) => {
  const page404 = path.join(docsBuildPath, '404.html');
  if (require('fs').existsSync(page404)) {
    return res.status(404).sendFile(page404);
  }
  return res.status(404).type('text').send("La documentation n'a pas encore été générée : lancer npm run docs:build.");
});

// 3. Routes d'affichage des pages (Front)

app.get('/', (req, res) => {
  res.render('login');
});

app.get('/login', (req, res) => {
  res.render('login');
});

// Page pour les comptes sanctionnés
app.get('/banned', (req, res) => {
  const statut = req.query.statut || 'suspendu';
  res.render('banned', { statut });
});

// Fil d'actualité
app.get('/home', authMiddleware, (req, res) => {
  // Deux vues possibles : toutes les publications ou celles des abonnements.
  const feedFilter = req.query.filter === 'following' ? 'following' : 'all';

  try {
    let publications = postService.getFeedForUser(req.user.idUser);

    if (feedFilter === 'following') {
      const abonnements = friendshipModel.listerAbonnements(db, req.user.idUser);
      const idsSuivis = new Set(abonnements.map(abonnement => Number(abonnement.idUser)));
      publications = publications.filter(publication =>
        idsSuivis.has(Number(publication.idUser))
      );
    }

    const suggestions = db.prepare(`
      SELECT u.idUser, u.pseudo, u.role, p.bio, m.nomMedia AS avatarNomMedia
      FROM Utilisateur u
      LEFT JOIN Profil p ON u.idUser = p.idUser
      LEFT JOIN Media m ON m.idMedia = p.idMedia
      WHERE u.idUser != ?
        AND u.idUser NOT IN (
          SELECT idUserBloque FROM Blocage WHERE idUserBloqueur = ?
          UNION
          SELECT idUserBloqueur FROM Blocage WHERE idUserBloque = ?
        )
      LIMIT 10
    `).all(req.user.idUser, req.user.idUser, req.user.idUser);

    res.render('feed', {
      user: req.user,
      publications,
      suggestions,
      linkifyHashtags,
      feedFilter
    });
  } catch (err) {
    console.error('Erreur GET /home :', err);
    res.render('feed', {
      user: req.user,
      publications: [],
      suggestions: [],
      linkifyHashtags,
      feedFilter
    });
  }
});

// Panel d'administration & modération
app.get('/admin', authMiddleware, adminOrModeratorMiddleware, (req, res) => {
  try {
    res.render('admin', { user: req.user });
  } catch (err) {
    console.error('Erreur GET /admin :', err);
    res.redirect('/home');
  }
});

// Panel Super Admin (protégé par le middleware basé sur le .env)
app.get('/super-admin', authMiddleware, superAdminMiddleware, (req, res) => {
  try {
    res.render('admin', { user: { ...req.user, role: 'superadmin' } });
  } catch (err) {
    console.error('Erreur GET /super-admin :', err);
    res.redirect('/home');
  }
});

// Messagerie
/**
 * Page /messages : liste des conversations de l'utilisateur connecté
 * (views/messages.ejs). En cas d'erreur, affiche une liste vide plutôt qu'une page d'erreur.
 */
app.get('/messages', authMiddleware, async (req, res) => {
  try {
    const conversations = await conversationService.getMyConversations(req.user.idUser);
    res.render('messages', {
      user: req.user,
      conversations: conversations || [],
      activeTab: 'messages'
    });
  } catch (err) {
    console.error('Erreur GET /messages :', err);
    res.render('messages', {
      user: req.user,
      conversations: [],
      activeTab: 'messages'
    });
  }
});

/**
 * Page d'une conversation (views/conversation.ejs).
 * Charge les messages (ce qui vérifie que l'utilisateur est membre), marque la
 * conversation comme lue, puis transmet à la vue le titre, les membres et le statut
 * de chef. Le JS de la page (public/js/messages.js) prend ensuite le relais.
 * Identifiant invalide, non-membre ou erreur : retour à /messages.
 */
app.get('/messages/:idConversation', authMiddleware, async (req, res) => {
  try {
    const idConversation = Number(req.params.idConversation);

    if (!Number.isInteger(idConversation) || idConversation <= 0) {
      return res.redirect('/messages');
    }

    const messages = await messageService.getMessages(idConversation, req.user.idUser);
    await messageService.markAsRead(idConversation, req.user.idUser);

    const membres = await conversationService.getConversationMembers(idConversation, req.user.idUser);
    // Même si l'utilisateur a retiré la conversation de sa liste, on retrouve son titre
    const conv = await conversationService.getConversationPourMembre(idConversation, req.user.idUser);

    const estCreateurCourant = (membres || []).some(
      (m) => m.idUser === req.user.idUser && !!m.estCreateur
    );

    res.render('conversation', {
      idConversation,
      titreConversation: conv ? (conv.titreGroupe || conv.autrePseudo || 'Discussion') : 'Discussion',
      estGroupe: !!(conv && conv.titreGroupe),
      avatarConversation: conv && !conv.titreGroupe ? conv.autreAvatarNomMedia : null,
      estCreateurCourant,
      membres: membres || [],
      messages: messages || [],
      idUserCourant: req.user.idUser,
      user: req.user,
      activeTab: 'messages'
    });
  } catch (err) {
    console.error('Erreur GET /messages/:idConversation :', err);
    res.redirect('/messages');
  }
});

// Notifications
app.get('/notifications', authMiddleware, async (req, res) => {
  try {
    const notifications = await notificationService.getMyNotifications(req.user.idUser);
    const enabled = notificationService.isEnabled(req.user.idUser);
    // On marque tout comme lu APRÈS avoir récupéré la liste,
    // pour que les non lues restent mises en évidence à cet affichage
    await notificationService.markAllAsRead(req.user.idUser);

    res.render('notification', {
      user: req.user,
      notifications,
      enabled,
      activeTab: 'notifications'
    });
  } catch (err) {
    console.error('Erreur GET /notifications :', err);
    res.render('notification', {
      user: req.user,
      notifications: [],
      enabled: true,
      activeTab: 'notifications'
    });
  }
});

// Mon profil
app.get('/profile', authMiddleware, async (req, res) => {
  try {
    const profile = await profileService.getMyProfile(req.user.idUser);

    const stats = {
      nbAbonnes: friendshipModel.listerAbonnes(db, req.user.idUser).length,
      nbAbonnements: friendshipModel.listerAbonnements(db, req.user.idUser).length,
      nbAmis: friendshipModel.listerAmis(db, req.user.idUser).length
    };

    res.render('profile', {
      profile,
      isOwner: true,
      estAbonne: false,
      sontAmis: false,
      jeLuiBloque: false,
      ilMeBloque: false,
      stats,
      user: req.user,
      linkifyHashtags
    });
  } catch (err) {
    console.error('Erreur GET /profile :', err);
    res.status(500).send('Erreur lors du chargement de votre profil.');
  }
});

// Paramètres
app.get('/settings', authMiddleware, (req, res) => {
  try {
    const user = db.prepare(`
      SELECT idUser, pseudo, email, dateNaissance, role, statut
      FROM Utilisateur
      WHERE idUser = ?
    `).get(req.user.idUser);

    if (!user) {
      return res.redirect('/login');
    }

    res.render('settings', {
      user,
      title: 'Paramètres'
    });
  } catch (err) {
    console.error('Erreur GET /settings :', err);
    res.redirect('/profile');
  }
});

// Publications (Pages Web)
app.get('/publication/create', authMiddleware, (req, res) => {
  res.render('posts', { user: req.user });
});

app.get('/publication/:idPubli', authMiddleware, commentController.renderPostPage);

// Profil édition
app.get('/profile/edit', authMiddleware, async (req, res) => {
  try {
    const profile = await profileService.getMyProfile(req.user.idUser);
    res.render('editProfile', { profile });
  } catch (err) {
    console.error('Erreur GET /profile/edit :', err);
    res.redirect('/profile');
  }
});

app.post('/profile/edit', authMiddleware, async (req, res) => {
  try {
    const { prenom, nom, bio } = req.body;
    await profileService.updateMyProfile(req.user.idUser, { prenom, nom, bio });
    res.redirect('/profile');
  } catch (err) {
    console.error('Erreur POST /profile/edit :', err);
    const profile = await profileService.getMyProfile(req.user.idUser);
    res.render('editProfile', {
      profile: { ...profile, ...req.body },
      error: err.message
    });
  }
});

// Profil public
app.get('/profile/:pseudo', authMiddleware, async (req, res) => {
  try {
    const targetProfile = await profileService.getPublicProfile(
      req.params.pseudo,
      req.user.idUser
    );

    const isOwner = req.user.idUser === targetProfile.idUser;
    let estAbonne = false;
    let sontAmis = false;
    let jeLuiBloque = false;
    let ilMeBloque = false;

    if (!isOwner) {
      const blockStatus = blockService.estBloque(req.user.idUser, targetProfile.idUser, db);
      jeLuiBloque = blockStatus.jeLuiBloque;
      ilMeBloque = blockStatus.ilMeBloque;

      const dejaAbonne = db.prepare(`
        SELECT 1
        FROM Abonnement
        WHERE idUserAbonne = ? AND idUserSuivi = ?
      `).get(req.user.idUser, targetProfile.idUser);

      estAbonne = !!dejaAbonne;
      sontAmis = friendshipModel.sontAmis(db, req.user.idUser, targetProfile.idUser);
    }

    const stats = {
      nbAbonnes: friendshipModel.listerAbonnes(db, targetProfile.idUser).length,
      nbAbonnements: friendshipModel.listerAbonnements(db, targetProfile.idUser).length,
      nbAmis: friendshipModel.listerAmis(db, targetProfile.idUser).length
    };

    res.render('profile', {
      profile: targetProfile,
      isOwner,
      estAbonne,
      sontAmis,
      jeLuiBloque,
      ilMeBloque,
      stats,
      user: req.user,
      linkifyHashtags
    });
  } catch (err) {
    console.error(`Erreur GET /profile/${req.params.pseudo} :`, err.message);
    res.redirect('/home');
  }
});

app.use('/search', searchRoutes);

// Uploads
app.get('/uploads/:filename', async (req, res) => {
  try {
    const filename = req.params.filename;

    if (filename !== path.basename(filename)) {
      return res.status(400).send('Nom de fichier invalide.');
    }

    const contentTypes = {
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.png': 'image/png',
      '.webp': 'image/webp',
      '.mp4': 'video/mp4',
      '.webm': 'video/webm',
      '.ogg': 'video/ogg',
      '.mov': 'video/quicktime'
    };

    const extension = path.extname(filename).toLowerCase();
    const contentType = contentTypes[extension];

    if (!contentType) {
      return res.status(404).send('Fichier non trouvé.');
    }

    const filePath = path.join(__dirname, '../uploads', filename);

    try {
      await fs.access(filePath);
    } catch {
      return res.status(404).send('Fichier non trouvé.');
    }

    res.set('X-Content-Type-Options', 'nosniff');
    res.type(contentType);

    return res.sendFile(path.resolve(filePath));
  } catch (error) {
    console.error('Erreur accès média :', error);
    return res.status(500).send('Erreur lors de la récupération du fichier.');
  }
});

// 4. Routes API (Back)
app.use('/api/auth', authRoutes);
app.use('/api/publications', postRoutes);
app.use('/api/publications', publicationRoutes);
app.use('/api/friendships', friendshipRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/user', userRoutes);
app.use('/api/conversations', conversationRoutes);
app.use('/api/conversations', messageRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/blocks', blockRoutes);

// Routes Signalement & Modération
if (reportRoutes) app.use('/api/signalements', reportRoutes);
if (adminRoutes) app.use('/api/admin', adminRoutes);

// 5. Route API inconnue : réponse JSON (au lieu de la page HTML par défaut d'Express)
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Route introuvable' });
});

// 6. Gestionnaire d'erreurs global : rattrape ce qui n'a pas été géré plus haut
// (JSON mal formé, corps trop volumineux, exception imprévue...).
// Jamais de pile d'appels ni de chemin de fichier renvoyé au client : détail uniquement dans les logs.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  const statut = err.status || err.statusCode;
  let code = 500;
  let message = 'Une erreur interne est survenue.';

  if (err.type === 'entity.parse.failed') {
    code = 400;
    message = 'Corps de requête invalide (JSON mal formé)';
  } else if (err.type === 'entity.too.large') {
    code = 413;
    message = 'Requête trop volumineuse';
  } else if (Number.isInteger(statut) && statut >= 400 && statut < 500) {
    code = statut;
    message = 'Requête invalide';
  } else {
    console.error(`Erreur non gérée ${req.method} ${req.originalUrl} :`, err);
  }

  if (req.originalUrl.startsWith('/api/')) {
    return res.status(code).json({ error: message });
  }
  return res.status(code).type('text/plain').send(message);
});

module.exports = app;
