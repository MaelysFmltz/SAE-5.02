/**
 * Logique front-end de la page de conversation (views/conversation.ejs) :
 * envoi d'un message, réception des nouveaux messages par polling (toutes les 3 s),
 * marquage en lu, modification / suppression de ses messages, réactions emoji,
 * suppression de la conversation de sa liste, gestion d'un groupe (membres,
 * ajout, renommage, départ, suppression) et signalement.
 * Les données de départ (id de la conversation, groupe ou non, utilisateur,
 * chef ou non) sont lues dans les attributs data-* de la balise <script>.
 * Tout texte venant des utilisateurs est inséré avec textContent (pas d'XSS).
 */
(function () {
  'use strict';

  const scriptTag = document.currentScript;
  const idConversation = Number(scriptTag.dataset.conversationId);
  const estGroupe = scriptTag.dataset.isGroup === 'true';
  const idUserCourant = Number(scriptTag.dataset.userId);
  const estCreateurCourant = scriptTag.dataset.estCreateur === 'true';

  const chatMessages = document.getElementById('chat-messages');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  const btnGroupMembers = document.getElementById('btn-group-members');
  const btnDeleteConversation = document.getElementById('btn-delete-conversation');
  const headerTitle = document.querySelector('.app-header__title');

  const POLL_INTERVAL_MS = 3000;

  // Doit correspondre à EMOJIS_AUTORISES côté serveur (messageService)
  const EMOJIS_REACTION = ['❤️', '😂', '😮', '😢', '😡', '👍'];

  /**
   * Formate une date d'envoi en heure courte « HH:MM » (format français).
   */
  function formatHeure(dateEnvoi) {
    return new Date(dateEnvoi).toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  /**
   * Fait défiler la zone de discussion tout en bas (dernier message visible).
   */
  function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  const ICONES_SVG = {
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    cross: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',
    smile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>',
    flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path><line x1="4" y1="22" x2="4" y2="15"></line></svg>'
  };

  /**
   * Crée un petit bouton d'action contenant une icône de ICONES_SVG
   * (nomIcone : 'edit', 'trash', 'check', 'cross', 'smile' ou 'flag').
   * innerHTML ne reçoit ici que nos propres SVG, jamais du texte utilisateur.
   */
  function creerBoutonIcone(nomIcone, titre) {
    const bouton = document.createElement('button');
    bouton.type = 'button';
    bouton.className = 'bubble-action';
    bouton.title = titre;
    bouton.innerHTML = ICONES_SVG[nomIcone];
    return bouton;
  }

  /**
   * Renvoie une Map idMessage -> élément de bulle, pour toutes les bulles déjà à
   * l'écran. Le polling s'en sert pour savoir quels messages sont nouveaux.
   */
  function bullesAffichees() {
    const map = new Map();
    chatMessages.querySelectorAll('.bubble[data-id]').forEach((el) => {
      map.set(Number(el.dataset.id), el);
    });
    return map;
  }

  /**
   * Empreinte de ce qui est affiché dans une bulle : le polling ne redessine
   * une bulle que si elle a réellement changé (contenu, suppression, réactions).
   */
  function signatureMessage(message) {
    return JSON.stringify([
      message.contenu,
      !!message.supprime,
      message.dateModification || null,
      (message.reactions || []).map(r => [r.emoji, r.total, !!r.parMoi])
    ]);
  }

  /**
   * Envoie au serveur la réaction choisie sur un message, puis redessine la bulle
   * avec la réponse. Re-cliquer le même emoji retire la réaction (géré côté serveur).
   */
  async function envoyerReaction(message, emoji) {
    try {
      const res = await fetch(
        `/api/conversations/${idConversation}/messages/${message.idMessage}/reaction`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ emoji })
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || 'Impossible de réagir à ce message.');
        return;
      }

      const bulle = chatMessages.querySelector(`.bubble[data-id="${message.idMessage}"]`);
      if (bulle) bulle.replaceWith(creerBulle(data));
    } catch (err) {
      console.error('Erreur réaction message :', err);
      alert('Erreur réseau lors de la réaction.');
    }
  }

  /**
   * Construit la ligne de pastilles « emoji + nombre » sous un message.
   * Le survol d'une pastille liste les pseudos ; un clic ajoute ou retire sa réaction.
   */
  function creerLigneReactions(message) {
    const ligne = document.createElement('div');
    ligne.className = 'bubble-reactions';

    (message.reactions || []).forEach((reaction) => {
      const pastille = document.createElement('button');
      pastille.type = 'button';
      pastille.className = 'bubble-reaction' + (reaction.parMoi ? ' by-me' : '');
      pastille.title = (reaction.pseudos || []).map(p => '@' + p).join(', ');
      pastille.setAttribute(
        'aria-label',
        `${reaction.emoji} ${reaction.total} — ${reaction.parMoi ? 'retirer ma réaction' : 'réagir aussi'}`
      );
      pastille.textContent = `${reaction.emoji} ${reaction.total}`;
      pastille.addEventListener('click', () => envoyerReaction(message, reaction.emoji));
      ligne.appendChild(pastille);
    });

    return ligne;
  }

  /**
   * Ouvre (ou ferme, si déjà ouvert) le petit menu des emojis sous une bulle.
   * Un seul menu est ouvert à la fois. Tant qu'il est ouvert, la bulle porte la
   * classe « picking » et le polling ne la redessine pas.
   */
  function ouvrirSelecteurReaction(bulle, message) {
    const existant = bulle.querySelector('.reaction-picker');
    if (existant) {
      existant.remove();
      bulle.classList.remove('picking');
      return;
    }

    // Un seul sélecteur ouvert à la fois
    chatMessages.querySelectorAll('.reaction-picker').forEach((el) => {
      el.closest('.bubble')?.classList.remove('picking');
      el.remove();
    });

    bulle.classList.add('picking');

    const selecteur = document.createElement('div');
    selecteur.className = 'reaction-picker';
    selecteur.setAttribute('role', 'menu');

    const maReaction = (message.reactions || []).find(r => r.parMoi);

    EMOJIS_REACTION.forEach((emoji) => {
      const choix = document.createElement('button');
      choix.type = 'button';
      choix.className = 'reaction-choice' + (maReaction && maReaction.emoji === emoji ? ' selected' : '');
      choix.textContent = emoji;
      choix.setAttribute('role', 'menuitem');
      choix.addEventListener('click', () => {
        bulle.classList.remove('picking');
        envoyerReaction(message, emoji);
      });
      selecteur.appendChild(choix);
    });

    bulle.appendChild(selecteur);
  }

  /**
   * Construit l'élément HTML complet d'un message (une « bulle »).
   * - message supprimé : texte « Ce message a été supprimé » + heure, sans actions ;
   * - sinon : texte (via textContent, donc sans risque XSS), réactions, heure
   *   (+ « modifié »), puis boutons : réagir, modifier (auteur), supprimer (auteur
   *   ou chef du groupe) et signaler (messages des autres).
   * data-signature mémorise ce qui est affiché, pour éviter des redessins inutiles.
   */
  function creerBulle(message) {
    const bulle = document.createElement('div');
    const estAMoi = message.idUser === idUserCourant;
    bulle.className = 'bubble ' + (estAMoi ? 'mine' : 'theirs') + (message.supprime ? ' deleted' : '');
    bulle.dataset.id = String(message.idMessage);
    bulle.dataset.signature = signatureMessage(message);

    if (message.supprime) {
      const texteSupprime = document.createElement('span');
      texteSupprime.className = 'bubble-deleted-text';
      texteSupprime.textContent = 'Ce message a été supprimé';
      bulle.appendChild(texteSupprime);

      const meta = document.createElement('div');
      meta.className = 'bubble-meta';
      meta.textContent = formatHeure(message.dateEnvoi);
      bulle.appendChild(meta);

      return bulle;
    }

    const texte = document.createElement('span');
    texte.className = 'bubble-text';
    texte.textContent = message.contenu;
    bulle.appendChild(texte);

    if (message.reactions && message.reactions.length > 0) {
      bulle.appendChild(creerLigneReactions(message));
    }

    const meta = document.createElement('div');
    meta.className = 'bubble-meta';
    meta.textContent = formatHeure(message.dateEnvoi) + (message.dateModification ? ' · modifié' : '');
    bulle.appendChild(meta);

    const actions = document.createElement('div');
    actions.className = 'bubble-actions';

    const btnReagir = creerBoutonIcone('smile', 'Réagir');
    btnReagir.addEventListener('click', () => ouvrirSelecteurReaction(bulle, message));
    actions.appendChild(btnReagir);

    const peutModifier = estAMoi;
    const peutSupprimer = estAMoi || (estGroupe && estCreateurCourant);

    if (peutModifier) {
      const btnEdit = creerBoutonIcone('edit', 'Modifier');
      btnEdit.addEventListener('click', () => activerEditionMessage(bulle, message));
      actions.appendChild(btnEdit);
    }

    if (peutSupprimer) {
      const btnDelete = creerBoutonIcone('trash', 'Supprimer');
      btnDelete.addEventListener('click', () => supprimerMessage(message, bulle));
      actions.appendChild(btnDelete);
    }

    // Bouton de signalement pour les messages reçus de tiers
    if (!estAMoi) {
      const btnReport = creerBoutonIcone('flag', 'Signaler ce message');
      btnReport.addEventListener('click', () => {
        if (typeof window.ouvrirSignalement === 'function') {
          window.ouvrirSignalement('message', message.idMessage);
        }
      });
      actions.appendChild(btnReport);
    }

    bulle.appendChild(actions);
    return bulle;
  }

  /**
   * Passe une bulle en mode édition : le texte est remplacé par un champ prérempli
   * et des boutons Valider / Annuler. Entrée valide, Échap annule.
   * Pendant l'édition (classe « editing »), le polling ne touche pas à la bulle.
   */
  function activerEditionMessage(bulle, message) {
    if (bulle.classList.contains('editing')) {
      return;
    }

    bulle.classList.add('editing');
    bulle.innerHTML = '';

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'bubble-edit-input';
    input.maxLength = 2000;
    input.value = message.contenu;
    bulle.appendChild(input);

    const controles = document.createElement('div');
    controles.className = 'bubble-edit-controls';

    const btnAnnuler = creerBoutonIcone('cross', 'Annuler');
    btnAnnuler.addEventListener('click', () => bulle.replaceWith(creerBulle(message)));

    const btnValider = creerBoutonIcone('check', 'Valider');
    btnValider.addEventListener('click', () => validerEditionMessage(bulle, message, input, btnValider));

    controles.appendChild(btnAnnuler);
    controles.appendChild(btnValider);
    bulle.appendChild(controles);

    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);

    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        btnValider.click();
      } else if (event.key === 'Escape') {
        event.preventDefault();
        btnAnnuler.click();
      }
    });
  }

  /**
   * Envoie le nouveau texte d'un message au serveur (PUT), puis remplace la bulle
   * en édition par la version renvoyée. En cas d'erreur, la bulle reste en édition.
   */
  async function validerEditionMessage(bulle, message, input, btnValider) {
    const nouveauContenu = input.value.trim();

    if (nouveauContenu.length === 0) {
      alert('Le message ne peut pas être vide.');
      return;
    }

    btnValider.disabled = true;

    try {
      const res = await fetch(`/api/conversations/${idConversation}/messages/${message.idMessage}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contenu: nouveauContenu })
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || 'Impossible de modifier le message.');
        btnValider.disabled = false;
        return;
      }

      bulle.replaceWith(creerBulle(data));
    } catch (err) {
      console.error('Erreur modification message :', err);
      alert('Erreur réseau lors de la modification du message.');
      btnValider.disabled = false;
    }
  }

  /**
   * Après confirmation, supprime un message (DELETE) et remplace sa bulle par la
   * version « Ce message a été supprimé » renvoyée par le serveur.
   */
  async function supprimerMessage(message, bulle) {
    if (!confirm('Supprimer ce message ?')) {
      return;
    }

    try {
      const res = await fetch(`/api/conversations/${idConversation}/messages/${message.idMessage}`, {
        method: 'DELETE'
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || 'Impossible de supprimer ce message.');
        return;
      }

      bulle.replaceWith(creerBulle(data));
    } catch (err) {
      console.error('Erreur suppression message :', err);
      alert('Erreur réseau lors de la suppression du message.');
    }
  }

  /**
   * Polling, appelé toutes les POLL_INTERVAL_MS (3 s) : récupère tous les messages
   * et met l'écran à jour.
   * - nouveau message : ajouté en bas, puis on défile et on marque comme lu ;
   * - message déjà affiché : redessiné seulement si sa signature a changé (texte
   *   modifié, suppression, réactions) et s'il n'est pas en cours d'édition ou de réaction.
   * Les erreurs réseau sont ignorées : on réessaie au tour suivant.
   */
  async function chargerNouveauxMessages() {
    let messages;

    try {
      const res = await fetch(`/api/conversations/${idConversation}/messages`);

      if (!res.ok) {
        return;
      }

      messages = await res.json();
    } catch (err) {
      console.error('Erreur de récupération des messages :', err);
      return;
    }

    if (!Array.isArray(messages)) {
      return;
    }

    const affichees = bullesAffichees();
    let aRecuNouveauxMessages = false;

    messages.forEach((message) => {
      const existante = affichees.get(message.idMessage);

      if (existante) {
        const occupee = existante.classList.contains('editing') || existante.classList.contains('picking');
        if (!occupee && existante.dataset.signature !== signatureMessage(message)) {
          existante.replaceWith(creerBulle(message));
        }
        return;
      }

      chatMessages.appendChild(creerBulle(message));
      aRecuNouveauxMessages = true;
    });

    if (aRecuNouveauxMessages) {
      scrollToBottom();

      fetch(`/api/conversations/${idConversation}/read`, {
        method: 'PUT'
      }).catch(() => {});
    }
  }

  chatForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const contenu = chatInput.value.trim();

    if (contenu.length === 0) {
      return;
    }

    const submitBtn = chatForm.querySelector('.chat-send-btn');
    submitBtn.disabled = true;

    try {
      const res = await fetch(`/api/conversations/${idConversation}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contenu })
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || 'Impossible d’envoyer le message.');
        return;
      }

      chatMessages.appendChild(creerBulle(data));
      chatInput.value = '';
      scrollToBottom();
    } catch (err) {
      console.error('Erreur envoi message :', err);
      alert('Erreur réseau lors de l’envoi du message.');
    } finally {
      submitBtn.disabled = false;
      chatInput.focus();
    }
  });

  scrollToBottom();
  chargerNouveauxMessages();
  setInterval(chargerNouveauxMessages, POLL_INTERVAL_MS);

  if (!estGroupe && btnDeleteConversation) {
    btnDeleteConversation.addEventListener('click', async () => {
      if (!confirm('Supprimer cette conversation de votre liste ? L’historique sera effacé pour vous uniquement : l’autre personne garde la conversation.')) {
        return;
      }

      btnDeleteConversation.disabled = true;

      try {
        const res = await fetch(`/api/conversations/${idConversation}`, { method: 'DELETE' });
        const data = await res.json();

        if (!res.ok) {
          alert(data.error || 'Impossible de supprimer la conversation.');
          btnDeleteConversation.disabled = false;
          return;
        }

        window.location.href = '/messages';
      } catch (err) {
        console.error('Erreur suppression conversation :', err);
        alert('Erreur réseau lors de la suppression de la conversation.');
        btnDeleteConversation.disabled = false;
      }
    });
  }

  if (estGroupe && btnGroupMembers) {
    btnGroupMembers.addEventListener('click', async () => {
      let membres;

      try {
        const res = await fetch(`/api/conversations/${idConversation}/members`);

        if (!res.ok) {
          alert('Impossible de récupérer les membres du groupe.');
          return;
        }

        const data = await res.json();
        membres = data.membres || [];
      } catch (err) {
        console.error('Erreur récupération membres :', err);
        alert('Erreur réseau lors de la récupération des membres.');
        return;
      }

      ouvrirGestionGroupe(membres);
    });
  }

  /**
   * Crée et affiche une fenêtre modale vide (fond + panneau) ;
   * renvoie { overlay, panel } pour la remplir.
   */
  function creerOverlay() {
    const overlay = document.createElement('div');
    overlay.className = 'add-participant-overlay';

    const panel = document.createElement('div');
    panel.className = 'add-participant-panel';
    overlay.appendChild(panel);

    document.body.appendChild(overlay);

    return { overlay, panel };
  }

  /**
   * Ouvre la fenêtre « Membres du groupe » (bouton en haut d'une conversation de groupe).
   * Pour tout le monde : liste des membres (👑 = chef), « Supprimer de ma liste », « Fermer ».
   * Pour le chef en plus : retirer un membre, ajouter des amis, renommer, supprimer
   * le groupe. Pour les autres membres : « Quitter le groupe ».
   * Les droits sont revérifiés côté serveur : cacher un bouton ne suffit pas à protéger.
   */
  async function ouvrirGestionGroupe(membres) {
    const estCreateurCourant = membres.some(
      (m) => m.idUser === idUserCourant && !!m.estCreateur
    );

    const { overlay, panel } = creerOverlay();

    const titre = document.createElement('h2');
    titre.textContent = 'Membres du groupe';
    panel.appendChild(titre);

    const liste = document.createElement('div');
    liste.className = 'add-participant-list';

    membres.forEach((membre) => {
      const ligne = document.createElement('div');
      ligne.className = 'group-member-row';

      const pseudo = document.createElement('span');
      pseudo.textContent = (membre.estCreateur ? '👑 ' : '') + '@' + membre.pseudo;
      ligne.appendChild(pseudo);

      if (estCreateurCourant && membre.idUser !== idUserCourant) {
        const btnRetirer = document.createElement('button');
        btnRetirer.type = 'button';
        btnRetirer.className = 'btn-remove-member';
        btnRetirer.textContent = 'Retirer';
        btnRetirer.addEventListener('click', async () => {
          if (!confirm(`Retirer @${membre.pseudo} du groupe ?`)) {
            return;
          }

          btnRetirer.disabled = true;

          try {
            const res = await fetch(
              `/api/conversations/${idConversation}/members/${membre.idUser}`,
              { method: 'DELETE' }
            );

            const data = await res.json();

            if (!res.ok) {
              alert(data.error || 'Impossible de retirer ce membre.');
              btnRetirer.disabled = false;
              return;
            }

            overlay.remove();
            window.location.reload();
          } catch (err) {
            console.error('Erreur retrait membre :', err);
            alert('Erreur réseau lors du retrait du membre.');
            btnRetirer.disabled = false;
          }
        });

        ligne.appendChild(btnRetirer);
      }

      liste.appendChild(ligne);
    });

    panel.appendChild(liste);

    if (estCreateurCourant) {
      panel.appendChild(document.createElement('hr'));
      await ajouterSectionAjoutParticipants(panel, membres);

      panel.appendChild(document.createElement('hr'));
      ajouterSectionRenommage(panel, overlay);
    }

    const actions = document.createElement('div');
    actions.className = 'add-participant-actions';

    if (estCreateurCourant) {
      const btnSupprimerGroupe = document.createElement('button');
      btnSupprimerGroupe.type = 'button';
      btnSupprimerGroupe.className = 'btn-remove-member';
      btnSupprimerGroupe.textContent = 'Supprimer le groupe';
      btnSupprimerGroupe.addEventListener('click', async () => {
        if (!confirm('Supprimer ce groupe pour tout le monde ? Cette action est irréversible.')) {
          return;
        }

        btnSupprimerGroupe.disabled = true;

        try {
          const res = await fetch(`/api/conversations/${idConversation}`, { method: 'DELETE' });
          const data = await res.json();

          if (!res.ok) {
            alert(data.error || 'Impossible de supprimer le groupe.');
            btnSupprimerGroupe.disabled = false;
            return;
          }

          window.location.href = '/messages';
        } catch (err) {
          console.error('Erreur suppression groupe :', err);
          alert('Erreur réseau lors de la suppression du groupe.');
          btnSupprimerGroupe.disabled = false;
        }
      });

      actions.appendChild(btnSupprimerGroupe);
    } else {
      const btnQuitter = document.createElement('button');
      btnQuitter.type = 'button';
      btnQuitter.className = 'btn-remove-member';
      btnQuitter.textContent = 'Quitter le groupe';
      btnQuitter.addEventListener('click', async () => {
        if (!confirm('Quitter ce groupe ?')) {
          return;
        }

        btnQuitter.disabled = true;

        try {
          const res = await fetch(`/api/conversations/${idConversation}/leave`, { method: 'POST' });
          const data = await res.json();

          if (!res.ok) {
            alert(data.error || 'Impossible de quitter le groupe.');
            btnQuitter.disabled = false;
            return;
          }

          window.location.href = '/messages';
        } catch (err) {
          console.error('Erreur pour quitter le groupe :', err);
          alert('Erreur réseau lors de la sortie du groupe.');
          btnQuitter.disabled = false;
        }
      });

      actions.appendChild(btnQuitter);
    }

    const btnMasquer = document.createElement('button');
    btnMasquer.type = 'button';
    btnMasquer.className = 'btn-remove-member';
    btnMasquer.textContent = 'Supprimer de ma liste';
    btnMasquer.title = 'Retire le groupe de votre liste et efface l’historique pour vous seulement. Il réapparaîtra au prochain message.';
    btnMasquer.addEventListener('click', async () => {
      if (!confirm('Supprimer ce groupe de votre liste ? L’historique sera effacé pour vous uniquement, et le groupe réapparaîtra au prochain message.')) {
        return;
      }

      btnMasquer.disabled = true;

      try {
        const res = await fetch(`/api/conversations/${idConversation}/masquer`, { method: 'POST' });
        const data = await res.json();

        if (!res.ok) {
          alert(data.error || 'Impossible de supprimer ce groupe de votre liste.');
          btnMasquer.disabled = false;
          return;
        }

        window.location.href = '/messages';
      } catch (err) {
        console.error('Erreur masquage groupe :', err);
        alert('Erreur réseau.');
        btnMasquer.disabled = false;
      }
    });

    actions.appendChild(btnMasquer);

    const btnFermer = document.createElement('button');
    btnFermer.type = 'button';
    btnFermer.className = 'btn-secondary';
    btnFermer.textContent = 'Fermer';
    btnFermer.addEventListener('click', () => overlay.remove());

    actions.appendChild(btnFermer);
    panel.appendChild(actions);
  }

  /**
   * Ajoute à la fenêtre du groupe la section « Ajouter des amis » (chef uniquement) :
   * cases à cocher pour les amis qui ne sont pas encore membres, puis envoi de la
   * sélection au serveur et rechargement de la page.
   */
  async function ajouterSectionAjoutParticipants(panel, membresActuels) {
    const sousTitre = document.createElement('h3');
    sousTitre.textContent = 'Ajouter des amis';
    panel.appendChild(sousTitre);

    let amis;

    try {
      const res = await fetch(`/api/friendships/${idUserCourant}/amis`);
      const data = res.ok ? await res.json() : [];
      amis = Array.isArray(data) ? data : (data.amis || []);
    } catch (err) {
      console.error('Erreur récupération amis :', err);
      amis = [];
    }

    const idsActuels = new Set(membresActuels.map((m) => m.idUser));
    const amisDisponibles = amis.filter((ami) => !idsActuels.has(ami.idUser));

    if (amisDisponibles.length === 0) {
      const vide = document.createElement('p');
      vide.className = 'empty-conversations';
      vide.textContent = 'Tous vos amis sont déjà dans ce groupe.';
      panel.appendChild(vide);
      return;
    }

    const liste = document.createElement('div');
    liste.className = 'add-participant-list';

    amisDisponibles.forEach((ami) => {
      const label = document.createElement('label');
      label.className = 'add-participant-item';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.value = String(ami.idUser);

      const pseudo = document.createElement('span');
      pseudo.textContent = '@' + ami.pseudo;

      label.appendChild(checkbox);
      label.appendChild(pseudo);
      liste.appendChild(label);
    });

    panel.appendChild(liste);

    const btnAjouter = document.createElement('button');
    btnAjouter.type = 'button';
    btnAjouter.className = 'btn-primary';
    btnAjouter.textContent = 'Ajouter au groupe';
    btnAjouter.addEventListener('click', async () => {
      const idsSelectionnes = Array.from(
        liste.querySelectorAll('input[type="checkbox"]:checked')
      ).map((el) => Number(el.value));

      if (idsSelectionnes.length === 0) {
        alert('Sélectionnez au moins un ami à ajouter.');
        return;
      }

      btnAjouter.disabled = true;

      try {
        const res = await fetch(`/api/conversations/${idConversation}/members`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ idUsers: idsSelectionnes })
        });

        const data = await res.json();

        if (!res.ok) {
          alert(data.error || 'Impossible d’ajouter ces participants.');
          return;
        }

        window.location.reload();
      } catch (err) {
        console.error('Erreur ajout participants :', err);
        alert('Erreur réseau lors de l’ajout des participants.');
      } finally {
        btnAjouter.disabled = false;
      }
    });

    panel.appendChild(btnAjouter);
  }

  /**
   * Ajoute à la fenêtre du groupe la section « Renommer le groupe » (chef uniquement).
   * Après succès, met à jour le titre affiché dans l'en-tête et l'onglet du navigateur.
   */
  function ajouterSectionRenommage(panel, overlay) {
    const sousTitre = document.createElement('h3');
    sousTitre.textContent = 'Renommer le groupe';
    panel.appendChild(sousTitre);

    const inputTitre = document.createElement('input');
    inputTitre.type = 'text';
    inputTitre.className = 'group-title-input';
    inputTitre.maxLength = 100;
    inputTitre.value = scriptTag.dataset.titreGroupe || '';
    panel.appendChild(inputTitre);

    const btnRenommer = document.createElement('button');
    btnRenommer.type = 'button';
    btnRenommer.className = 'btn-primary';
    btnRenommer.textContent = 'Renommer';
    btnRenommer.addEventListener('click', async () => {
      const nouveauTitre = inputTitre.value.trim();

      if (nouveauTitre.length === 0) {
        alert('Le nom du groupe ne peut pas être vide.');
        return;
      }

      btnRenommer.disabled = true;

      try {
        const res = await fetch(`/api/conversations/${idConversation}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ titreGroupe: nouveauTitre })
        });

        const data = await res.json();

        if (!res.ok) {
          alert(data.error || 'Impossible de renommer le groupe.');
          return;
        }

        if (headerTitle) {
          headerTitle.textContent = data.titreGroupe;
        }

        document.title = data.titreGroupe + ' — Pixora';
        overlay.remove();
      } catch (err) {
        console.error('Erreur renommage groupe :', err);
        alert('Erreur réseau lors du renommage du groupe.');
      } finally {
        btnRenommer.disabled = false;
      }
    });

    panel.appendChild(btnRenommer);
  }
})();