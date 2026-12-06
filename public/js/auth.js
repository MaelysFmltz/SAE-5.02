/**
 * Page de connexion / inscription (views/login.ejs)
 *  - bascule entre les onglets (et ouverture directe de l'inscription avec /login#inscription)
 *  - affichage / masquage des mots de passe
 *  - inscription : vérification en direct du pseudo, de l'email, des règles du
 *    mot de passe (les mêmes que côté serveur, validationUtils.js) et de la
 *    confirmation ; le bouton reste désactivé tant que tout n'est pas valide
 *  - après l'inscription, connexion automatique puis redirection vers l'accueil
 */
(function () {
  const tabLogin = document.getElementById('tab-login');
  const tabRegister = document.getElementById('tab-register');
  const formLogin = document.getElementById('form-login');
  const formRegister = document.getElementById('form-register');
  const alertBox = document.getElementById('alert-box');

  // ---------- Messages ----------
  function afficherMessage(texte, type = 'error') {
    alertBox.textContent = texte;
    alertBox.className = 'alert ' + (type === 'success' ? 'alert-success' : 'alert-error');
    alertBox.hidden = false;
  }

  function masquerMessage() {
    alertBox.hidden = true;
  }

  // ---------- Onglets ----------
  function ouvrirOnglet(nom) {
    const inscription = nom === 'register';
    tabLogin.classList.toggle('active', !inscription);
    tabRegister.classList.toggle('active', inscription);
    tabLogin.setAttribute('aria-selected', String(!inscription));
    tabRegister.setAttribute('aria-selected', String(inscription));
    formLogin.hidden = inscription;
    formRegister.hidden = !inscription;
    masquerMessage();
    const premierChamp = (inscription ? formRegister : formLogin).querySelector('input');
    if (premierChamp) premierChamp.focus();
  }

  tabLogin.addEventListener('click', () => ouvrirOnglet('login'));
  tabRegister.addEventListener('click', () => ouvrirOnglet('register'));
  document.querySelectorAll('[data-open-tab]').forEach((bouton) => {
    bouton.addEventListener('click', () => ouvrirOnglet(bouton.dataset.openTab));
  });

  if (window.location.hash === '#inscription') {
    ouvrirOnglet('register');
  }

  // ---------- Afficher / masquer un mot de passe ----------
  document.querySelectorAll('.toggle-password').forEach((bouton) => {
    bouton.addEventListener('click', () => {
      const champ = document.getElementById(bouton.dataset.target);
      const visible = champ.type === 'text';
      champ.type = visible ? 'password' : 'text';
      bouton.classList.toggle('is-visible', !visible);
      const libelle = visible ? 'Afficher le mot de passe' : 'Masquer le mot de passe';
      bouton.setAttribute('aria-label', libelle);
      bouton.title = libelle;
    });
  });

  // ---------- Connexion ----------
  async function seConnecter(email, motDePasse) {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email, motDePasse })
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, data };
  }

  formLogin.addEventListener('submit', async (e) => {
    e.preventDefault();
    masquerMessage();

    const email = document.getElementById('login-email').value.trim();
    const motDePasse = document.getElementById('login-password').value;

    if (!email || !motDePasse) {
      return afficherMessage('Renseignez votre email et votre mot de passe.');
    }

    const bouton = formLogin.querySelector('button[type="submit"]');
    bouton.disabled = true;
    bouton.classList.add('is-loading');

    try {
      const { ok, data } = await seConnecter(email, motDePasse);
      if (!ok) {
        afficherMessage(data.error || 'Identifiants invalides');
        return;
      }
      window.location.href = '/home';
    } catch (err) {
      afficherMessage('Erreur réseau ou serveur inaccessible.');
    } finally {
      bouton.disabled = false;
      bouton.classList.remove('is-loading');
    }
  });

  // ---------- Inscription : validation en direct ----------
  const champPseudo = document.getElementById('reg-pseudo');
  const champEmail = document.getElementById('reg-email');
  const champNaissance = document.getElementById('reg-birth');
  const champMdp = document.getElementById('reg-password');
  const champConfirm = document.getElementById('reg-password-confirm');
  const boutonInscription = document.getElementById('btn-register');
  const aidePseudo = document.getElementById('hint-pseudo');
  const aideEmail = document.getElementById('hint-email');
  const aideConfirm = document.getElementById('hint-confirm');
  const jauge = document.getElementById('pw-meter');
  const jaugeLibelle = document.getElementById('pw-meter-label');

  // Mêmes règles que src/utils/validationUtils.js
  const PSEUDO_REGEX = /^[a-z0-9_-]{3,30}$/;
  const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/;
  const REGLES_MDP = {
    length: (v) => v.length >= 8 && v.length <= 128,
    lower: (v) => /[a-z]/.test(v),
    upper: (v) => /[A-Z]/.test(v),
    digit: (v) => /[0-9]/.test(v),
    special: (v) => /[^a-zA-Z0-9]/.test(v)
  };
  const NIVEAUX = ['', 'Faible', 'Moyen', 'Bon', 'Excellent'];

  function marquer(champ, aide, valide, texte) {
    // valide : true (ok), false (erreur), null (neutre, champ pas encore rempli)
    champ.classList.toggle('is-valid', valide === true);
    champ.classList.toggle('is-invalid', valide === false);
    if (aide) {
      aide.classList.toggle('ok', valide === true);
      aide.classList.toggle('error', valide === false);
      if (texte !== undefined) {
        aide.textContent = texte;
        aide.hidden = !texte;
      }
    }
  }

  function pseudoValide() {
    // Le serveur met le pseudo en minuscules : on le fait aussi pendant la saisie
    const brut = champPseudo.value;
    if (brut !== brut.toLowerCase()) champPseudo.value = brut.toLowerCase();
    const valeur = champPseudo.value.trim();
    if (!valeur) {
      marquer(champPseudo, aidePseudo, null);
      return false;
    }
    const ok = PSEUDO_REGEX.test(valeur);
    marquer(champPseudo, aidePseudo, ok);
    return ok;
  }

  function emailValide() {
    const valeur = champEmail.value.trim();
    if (!valeur) {
      marquer(champEmail, aideEmail, null, '');
      return false;
    }
    const ok = EMAIL_REGEX.test(valeur) && !valeur.includes('..');
    marquer(champEmail, aideEmail, ok, ok ? '' : 'Adresse email invalide.');
    return ok;
  }

  function mdpValide() {
    const valeur = champMdp.value;
    let respectees = 0;
    Object.entries(REGLES_MDP).forEach(([nom, test]) => {
      const ok = test(valeur);
      if (ok) respectees++;
      const ligne = document.querySelector(`[data-rule="${nom}"]`);
      ligne.classList.toggle('ok', ok);
    });

    // Jauge de force : règles respectées + bonus de longueur
    let niveau = 0;
    if (valeur) {
      niveau = respectees <= 2 ? 1 : respectees <= 4 ? 2 : 3;
      if (respectees === 5 && valeur.length >= 12) niveau = 4;
    }
    jauge.dataset.level = String(niveau);
    jaugeLibelle.textContent = valeur ? 'Force : ' + NIVEAUX[niveau] : '';

    const ok = respectees === 5;
    marquer(champMdp, null, valeur ? ok : null);
    return ok;
  }

  function confirmationValide() {
    const confirmation = champConfirm.value;
    if (!confirmation) {
      marquer(champConfirm, aideConfirm, null, '');
      return false;
    }
    const ok = confirmation === champMdp.value;
    marquer(
      champConfirm,
      aideConfirm,
      ok,
      ok ? 'Les mots de passe correspondent.' : 'Les mots de passe ne correspondent pas.'
    );
    return ok;
  }

  function mettreAJourBouton() {
    const tout = [pseudoValide(), emailValide(), mdpValide(), confirmationValide()];
    boutonInscription.disabled = !tout.every(Boolean);
  }

  [champPseudo, champEmail, champMdp, champConfirm].forEach((champ) => {
    champ.addEventListener('input', mettreAJourBouton);
  });

  // ---------- Inscription : envoi ----------
  formRegister.addEventListener('submit', async (e) => {
    e.preventDefault();
    masquerMessage();
    mettreAJourBouton();
    if (boutonInscription.disabled) {
      return afficherMessage('Vérifiez les champs signalés en rouge.');
    }

    const pseudo = champPseudo.value.trim();
    const email = champEmail.value.trim();
    const dateNaissance = champNaissance.value;
    const motDePasse = champMdp.value;
    const confirmationMotDePasse = champConfirm.value;

    boutonInscription.disabled = true;
    boutonInscription.classList.add('is-loading');

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pseudo, email, motDePasse, confirmationMotDePasse, dateNaissance })
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        afficherMessage(data.error || 'Erreur lors de la création du compte');
        return;
      }

      // Compte créé : connexion automatique
      const connexion = await seConnecter(email, motDePasse);
      if (connexion.ok) {
        window.location.href = '/home';
        return;
      }

      ouvrirOnglet('login');
      document.getElementById('login-email').value = email;
      afficherMessage('Compte créé ! Vous pouvez maintenant vous connecter.', 'success');
    } catch (err) {
      afficherMessage('Erreur réseau ou serveur inaccessible.');
    } finally {
      boutonInscription.classList.remove('is-loading');
      mettreAJourBouton();
    }
  });
})();
