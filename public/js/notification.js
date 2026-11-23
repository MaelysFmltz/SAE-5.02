/**
 * Pastilles, mini-fenêtre et interrupteur de notifications.
 *  - #notif-badge : pastille de la cloche (header du feed), masquée si les notifications sont désactivées
 *  - #msg-badge   : pastille du bouton Messagerie (barre du bas), indépendante du réglage
 *  - #btn-notif-toggle / #notif-popup : mini-fenêtre des 3 dernières notifications (feed)
 *  - #notif-switch : interrupteur d'activation (page /notifications)
 * Chargé par navbar.ejs. Chaque élément est ignoré s'il n'existe pas dans la page.
 */

function afficherPastille(badge, nombre) {
  if (!badge || !nombre || nombre <= 0) return;
  badge.textContent = nombre > 9 ? '9+' : String(nombre);
  badge.hidden = false;
}

/**
 * Charge les compteurs et affiche les pastilles.
 * Renvoie les données reçues (count, messages, enabled), ou null en cas de problème.
 */
async function chargerPastilles() {
  const notifBadge = document.getElementById('notif-badge');
  const msgBadge = document.getElementById('msg-badge');
  if (!notifBadge && !msgBadge) return null;

  try {
    const res = await fetch('/api/notifications/unread-count');
    if (!res.ok) return null;

    const data = await res.json();
    if (data.enabled !== false) {
      afficherPastille(notifBadge, data.count);
    }
    afficherPastille(msgBadge, data.messages);
    return data;
  } catch (err) {
    console.error('Erreur chargement des pastilles :', err);
    return null;
  }
}

/**
 * Date SQLite ("2026-11-15 10:30:00", en UTC) vers un affichage lisible
 */
function formaterDate(dateSql) {
  const date = new Date(dateSql.replace(' ', 'T') + 'Z');
  return date.toLocaleString('fr-FR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function initialiserMiniFenetre(etatPromise) {
  const bouton = document.getElementById('btn-notif-toggle');
  const fenetre = document.getElementById('notif-popup');
  const liste = document.getElementById('notif-popup-list');
  const croix = document.getElementById('notif-popup-close');
  const avis = document.getElementById('notif-popup-notice');
  if (!bouton || !fenetre || !liste) return;

  function afficherMessage(texte) {
    liste.textContent = '';
    const message = document.createElement('p');
    message.className = 'notif-popup-empty';
    message.textContent = texte;
    liste.appendChild(message);
  }

  /**
   * Marque comme lu le groupe de notifications cliqué (sans bloquer la navigation en cas d'erreur)
   */
  function marquerLu(notification) {
    return fetch('/api/notifications/read', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: notification.type, idSource: notification.idSource })
    }).catch(() => {});
  }

  function afficherListe(notifications) {
    if (notifications.length === 0) {
      afficherMessage('Aucune notification pour l\u2019instant');
      return;
    }

    liste.textContent = '';
    notifications.forEach((notification) => {
      const lien = document.createElement('a');
      lien.href = notification.lien;
      lien.className = 'notif-popup-item' + (notification.nonLues > 0 ? ' unread' : '');

      const texte = document.createElement('span');
      texte.textContent = notification.texte;

      const date = document.createElement('span');
      date.className = 'notif-popup-date';
      date.textContent = formaterDate(notification.dateDerniere);

      lien.append(texte, date);

      lien.addEventListener('click', (event) => {
        // Ctrl / Cmd / Maj + clic : comportement normal du navigateur (nouvel onglet...)
        if (event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        marquerLu(notification).finally(() => {
          window.location.href = notification.lien;
        });
      });

      liste.appendChild(lien);
    });
  }

  async function chargerNotifications() {
    afficherMessage('Chargement...');
    try {
      const res = await fetch('/api/notifications');
      if (!res.ok) throw new Error('Statut ' + res.status);

      const notifications = await res.json();
      afficherListe(notifications.slice(0, 3));
    } catch (err) {
      console.error('Erreur chargement des notifications :', err);
      afficherMessage('Impossible de charger les notifications.');
    }
  }

  async function ouvrir() {
    fenetre.hidden = false;
    bouton.setAttribute('aria-expanded', 'true');

    // Avertissement si les notifications sont désactivées (la liste reste affichée)
    const etat = await etatPromise;
    if (avis) avis.hidden = !(etat && etat.enabled === false);

    chargerNotifications();
  }

  function fermer() {
    fenetre.hidden = true;
    bouton.setAttribute('aria-expanded', 'false');
  }

  bouton.addEventListener('click', (event) => {
    event.stopPropagation();
    if (fenetre.hidden) {
      ouvrir();
    } else {
      fermer();
    }
  });

  if (croix) croix.addEventListener('click', fermer);

  document.addEventListener('click', (event) => {
    if (!fenetre.hidden && !fenetre.contains(event.target) && !bouton.contains(event.target)) {
      fermer();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') fermer();
  });
}

/**
 * Interrupteur d'activation de la page /notifications
 */
function initialiserInterrupteur() {
  const interrupteur = document.getElementById('notif-switch');
  if (!interrupteur) return;

  const texteActif = document.getElementById('notif-hint-on');
  const texteInactif = document.getElementById('notif-hint-off');

  function afficherEtat(actif) {
    if (texteActif) texteActif.hidden = !actif;
    if (texteInactif) texteInactif.hidden = actif;
  }

  interrupteur.addEventListener('change', async () => {
    const actif = interrupteur.checked;
    interrupteur.disabled = true;

    try {
      const res = await fetch('/api/notifications/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enabled: actif })
      });
      if (!res.ok) throw new Error('Statut ' + res.status);

      afficherEtat(actif);
    } catch (err) {
      console.error('Erreur modification du réglage :', err);
      interrupteur.checked = !actif; // on annule le changement visuel
      alert('Impossible de modifier le réglage des notifications.');
    } finally {
      interrupteur.disabled = false;
    }
  });
}

const etatPastilles = chargerPastilles();
initialiserMiniFenetre(etatPastilles);
initialiserInterrupteur();

