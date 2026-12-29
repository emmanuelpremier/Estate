/* ============================================================
   IMMO-WORLD — Interactions de la page d'accueil
   Thème · i18n (FR/EN/WO/AR) · recherche · annonces · modales
   ============================================================ */
(function () {
  'use strict';

  var root = document.documentElement;
  var $ = function (selector, context) { return (context || document).querySelector(selector); };
  var $$ = function (selector, context) {
    return Array.prototype.slice.call((context || document).querySelectorAll(selector));
  };

  var store = {
    get: function (key) {
      try { return window.localStorage.getItem(key); } catch (error) { return null; }
    },
    set: function (key, value) {
      try { window.localStorage.setItem(key, value); } catch (error) { /* ignoré */ }
    }
  };

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
    });
  }

  function pad(value) {
    return String(value).padStart(2, '0');
  }

  function formatTime(totalSeconds) {
    return pad(Math.floor(totalSeconds / 60)) + ':' + pad(totalSeconds % 60);
  }

  function clock(isoString) {
    var date = new Date(isoString);
    if (isNaN(date.getTime())) { return ''; }
    return pad(date.getHours()) + ':' + pad(date.getMinutes());
  }

  function initials(name) {
    return String(name).split(/\s+/).filter(Boolean).slice(0, 2).map(function (word) {
      return word.charAt(0);
    }).join('').toUpperCase();
  }

  /* ============================================================
     1. DICTIONNAIRE FR / EN / WO / AR
     ============================================================ */
  var I18N = {
    fr: {
      'brand.tagline': "Immobilier · Côte d'Ivoire",
      'nav.addProperty': 'Bien',
      'nav.addTenant': 'Locataire',
      "pwa.install": "Installer l'application",
      'pwa.bannerSub': 'Accès rapide, même hors ligne',
      'pwa.installAction': 'Installer',
      'pwa.dismiss': 'Fermer',
      'pwa.installed': 'Application installée.',
      'hero.eyebrow': "Plateforme immobilière — Côte d'Ivoire",
      'hero.title': 'Trouvez votre prochain <span class="text-gradient">chez-vous</span> en toute confiance.',
      'hero.sub': "Villas, appartements et bureaux vérifiés à Abidjan et partout au pays. Contactez les agents en un clic et payez en FCFA, sans intermédiaire inutile.",
      'hero.stat1': 'annonces vérifiées',
      'hero.stat2': 'villes couvertes',
      'hero.stat3': 'satisfaction clients',
      'search.pays': 'Pays',
      'search.ville': 'Ville',
      'search.commune': 'Commune',
      'search.quartier': 'Quartier',
      'search.prix': 'Prix max',
      'search.allCities': 'Toutes les villes',
      'search.allCommunes': 'Toutes les communes',
      'search.quartierPlaceholder': 'Ex : Riviera Golf',
      'search.prixPlaceholder': 'Ex : 500 000',
      'search.submit': 'Rechercher',
      'search.reset': 'Réinitialiser',
      'trust.1.title': 'Annonces vérifiées',
      'trust.1.text': 'Documents contrôlés par nos agents',
      'trust.2.title': 'Paiement Mobile Money',
      'trust.2.text': 'Orange, MTN, Wave & carte bancaire',
      'trust.3.title': 'Assistance 7j/7',
      'trust.3.text': 'Une équipe basée à Abidjan',
      'kyc.editReupload': 'Réupload / Modifier',
      'kyc.registerAnother': 'Inscrire un autre compte',
      'kyc.profileCard': "Statut de vérification d'identité",
      'kyc.progressTimeline': 'Progression de la vérification',
      'kyc.pendingReview': 'En cours de vérification',
      'kyc.applicantName': 'Nom',
      'kyc.applicantRole': 'Rôle',
      'kyc.applicantPhone': 'Téléphone',
      'kyc.applicantId': 'N° CNI / Passeport',
      'kyc.step1': '1. Document téléversé',
      'kyc.step2': '2. Vérification admin',
      'kyc.step3': '3. Compte vérifié',
      'catalog.title': 'Biens disponibles',
      'catalog.found': "biens trouvés · Côte d'Ivoire",
      'catalog.showingPre': '',
      'catalog.showingPost': 'biens trouvés',
      'catalog.nearMe': 'Utiliser ma position',
      'catalog.nearMeActive': 'Position active',
      'catalog.view.list': 'Liste',
      'catalog.view.map': 'Carte',
      'catalog.mapHint': 'Cliquez sur un marqueur pour voir le bien.',
      'catalog.distance': 'Distance',
      'catalog.kmAway': '{km} km',
      'catalog.locating': 'Localisation en cours...',
      'catalog.locationDenied': 'Position indisponible. Affichage des distances depuis le Plateau (Abidjan).',
      'catalog.locationReady': 'Biens triés du plus proche au plus éloigné.',
      'catalog.mapNoResults': 'Aucun bien à afficher sur la carte pour ces filtres.',
      'card.details': 'Voir détails',
      'pd.gallery': 'Galerie',
      'pd.features': 'Caractéristiques',
      'pd.surface': 'Surface',
      'pd.bedrooms': 'Chambres',
      'pd.rooms': 'Pièces',
      'pd.bathrooms': 'Salles de bain',
      'pd.description': 'Description',
      'pd.amenities': 'Équipements',
      'pd.location': 'Emplacement',
      'pd.nearby': 'À proximité',
      'pd.openMaps': 'Ouvrir dans Google Maps',
      'pd.agent': 'Agent immobilier',
      'pd.whatsapp': 'WhatsApp',
      'pd.schedule': 'Planifier une visite',
      'pd.date': 'Date souhaitée',
      'pd.slot': 'Créneau',
      'pd.slotMorning': 'Matin (9h – 12h)',
      'pd.slotAfternoon': 'Après-midi (12h – 17h)',
      'pd.slotEvening': 'Soir (17h – 19h)',
      'pd.visitorName': 'Nom du visiteur',
      'pd.phone': 'Téléphone',
      'pd.confirmVisit': 'Confirmer la visite',
      'pd.verified': 'Annonce vérifiée',
      'pd.perMonth': '/mois',
      'pd.visitSaved': 'Visite planifiée ! Nous vous recontactons rapidement.',
      'pd.errName': 'Indiquez votre nom complet.',
      'pd.errDate': 'Choisissez une date.',
      'pd.amenity.security': 'Sécurité 24/7',
      'pd.amenity.generator': 'Groupe électrogène',
      'pd.amenity.pool': 'Piscine',
      'pd.amenity.parking': 'Parking',
      'pd.amenity.fiber': 'Internet fibre',
      'pd.amenity.ac': 'Climatisation',
      'filter.all': 'Tout',
      'filter.sale': 'En vente',
      'filter.rent': 'À louer',
      'empty.title': 'Aucun bien ne correspond à votre recherche',
      'empty.text': 'Essayez une autre commune, un quartier plus large ou un budget plus élevé.',
      'empty.reset': 'Réinitialiser les filtres',
      'property.1.title': 'Villa moderne 5 pièces',
      'property.1.desc': 'Villa contemporaine avec piscine, garage double et jardin arboré, à deux pas des écoles internationales de la Riviera.',
      'property.2.title': 'Appartement standing 3 pièces',
      'property.2.desc': 'Appartement lumineux au 4e étage avec balcon, cuisine équipée et parking sécurisé en Zone 4.',
      'property.3.title': 'Studio meublé cosy',
      'property.3.desc': 'Studio entièrement meublé, idéal pour un jeune actif, à 5 minutes du Plateau et des transports.',
      'property.4.title': 'Duplex avec piscine',
      'property.4.desc': 'Duplex de standing avec piscine privée, terrasse panoramique et finitions haut de gamme à Bingerville.',
      'property.5.title': 'Maison familiale 4 pièces',
      'property.5.desc': 'Maison familiale sur terrain titré avec cour spacieuse, garage et quartier calme à Niangon Sud.',
      'property.6.title': 'Bureau aménagé open-space',
      'property.6.desc': 'Plateau de bureaux open-space climatisé, 2 salles de réunion et fibre optique, au cœur de la Cité Administrative.',
      'property.7.title': 'Appartement moderne en résidence blanche',
      'property.7.desc': 'Appartement lumineux de 3 pièces dans une résidence blanche sécurisée à Riviera Palmeraie : balcon, cuisine américaine équipée et parking privé.',
      'property.8.title': "Duplex contemporain d'architecte",
      'property.8.desc': "Duplex d'architecte aux volumes généreux en Zone 4 : double séjour, terrasse, cuisine équipée et deux places de parking sécurisées.",
      'property.9.title': 'Duplex familial exécutif',
      'property.9.desc': 'Duplex familial spacieux à Bingerville : grand séjour, trois chambres, cour privative et garage, dans un quartier calme et verdoyant.',
      'property.10.title': 'Villa de luxe illuminée avec terrasse',
      'property.10.desc': "Villa d'exception au cœur du quartier des Ambassades : vastes réceptions, suite parentale, terrasse éclairée, piscine et garage double.",
      'property.11.title': 'Villa moderne à étage',
      'property.11.desc': 'Villa contemporaine à étage entre Assinie et Grand-Bassam : séjour ouvert sur la terrasse, quatre chambres et accès direct à la lagune.',
      'card.sale': 'En Vente',
      'card.rent': 'À Louer',
      'card.like': "J'aime",
      'card.comment': 'Commenter',
      'card.files': 'Fichier',
      'card.call': 'Appeler',
      'card.lot': 'Lot',
      'card.ilot': 'Îlot',
      'tab.inscription': 'Inscription',
      'tab.boutique': 'Boutique',
      'tab.paiement': 'Paiement',
      'tab.tableaux': 'Tableaux',
      'tab.gestion': 'Gestion',
      'tab.messagerie': 'Messagerie',
      'reg.eyebrow': 'Espace personnel',
      'reg.title': 'Inscription',
      'reg.sub': "Rejoignez la communauté immobilière ivoirienne en 2 minutes.",
      'reg.modeRegister': 'Créer un compte',
      'reg.modeLogin': 'Se connecter',
      'reg.roleLabel': "Je m'inscris en tant que",
      'reg.roleBailleur': 'Bailleur',
      'reg.roleBailleurSub': 'Propriétaire',
      'reg.roleAgence': 'Agence',
      'reg.roleAgenceSub': 'Professionnel',
      'reg.roleLocataire': 'Locataire',
      'reg.roleLocataireSub': 'Chercheur',
      'reg.hint.bailleur': 'Publiez vos biens et suivez vos loyers en toute simplicité.',
      'reg.hint.agence': 'Gérez votre portefeuille, vos agents et vos annonces au même endroit.',
      'reg.hint.locataire': "Recevez des alertes dès qu'un bien correspond à votre budget.",
      'reg.fullName': 'Nom complet',
      'reg.fullNamePh': 'Ex : Awa Koné',
      'reg.phone': 'Téléphone',
      'reg.phonePh': '07 08 45 12 90',
      'reg.cni': 'N° CNI / Passeport',
      'reg.cniPh': 'CI00123456789',
      'reg.commune': 'Commune',
      'reg.communePh': 'Choisir une commune',
      'reg.quartier': 'Quartier',
      'reg.quartierPh': 'Ex : Riviera Golf',
      'reg.lot': 'N° de lot',
      'reg.lotPh': 'Ex : 142',
      'reg.ilot': "N° d'îlot",
      'reg.ilotPh': 'Ex : 27',
      'reg.password': 'Mot de passe',
      'reg.passwordPh': '8 caractères minimum',
      'reg.showPassword': 'Afficher le mot de passe',
      'reg.hidePassword': 'Masquer le mot de passe',
      'reg.photo': 'Photo de profil',
      'reg.photoHint': 'JPG ou PNG · 2 Mo max',
      'reg.doc': "Pièce d'identité",
      'reg.docHint': 'CNI ou passeport · JPG, PNG ou PDF',
      'reg.choose': 'Choisir',
      'reg.remove': 'Retirer',
      'reg.image': 'Image',
      'reg.pdf': 'PDF',
      'reg.consent': "J'accepte les conditions d'utilisation et la politique de confidentialité.",
      'reg.submit': 'Créer mon compte',
      'reg.login': 'Se connecter',
      'reg.hint': "Un numéro de téléphone ivoirien (+225) suffit pour créer un compte. Aucun frais d'inscription.",
      'reg.errRequired': 'Champ obligatoire.',
      'reg.errPhone': 'Numéro ivoirien invalide (10 chiffres).',
      'reg.errPassword': '8 caractères minimum.',
      'reg.errConsent': 'Veuillez accepter les conditions.',
      'reg.uploadType': 'Format de fichier non supporté.',
      'reg.uploadSize': 'Fichier trop volumineux (2 Mo max).',
      'reg.uploadPhotoDone': 'Photo ajoutée.',
      'reg.uploadDocDone': 'Document ajouté.',
      'reg.uploadRemoved': 'Fichier retiré.',
      'reg.success': 'Compte {role} créé avec succès.',
      'reg.loginSuccess': 'Connexion réussie. Bienvenue !',
      'modal.cancel': 'Annuler',
      'modal.send': 'Envoyer',
      'modal.close': 'Fermer',
      'modal.messageTitle': 'Envoyer un message',
      'modal.recipient': 'Destinataire',
      'modal.messageLabel': 'Votre message',
      'modal.voiceTitle': 'Commenter en vocal',
      'modal.voiceIdle': 'Appuyez pour enregistrer',
      'modal.recording': 'Enregistrement en cours…',
      'modal.voiceHint': 'Décrivez votre budget, la date de visite souhaitée et vos questions. (Démo : enregistrement simulé.)',
      'modal.voiceSend': 'Envoyer la note vocale',
      'modal.filesTitle': 'Documents du bien',
      'modal.filesVerified': 'Dossier vérifié',
      'modal.verified': 'Vérifié',
      'modal.download': 'Télécharger',
      'modal.docsHint': "Documents contrôlés par nos agents avant la publication de l'annonce.",
      'modal.callTitle': "Contacter l'agent",
      'modal.callAudio': 'Appel Audio',
      'modal.callVideo': 'Appel Vidéo',
      'modal.callCopy': 'Copier le numéro',
      'modal.callHint': "Numéro direct vérifié — réponse en moins de 2 h. L'appel vidéo s'ouvre via WhatsApp.",
      'modal.verifiedAgent': 'Agent vérifié',
      'doc.tf': 'Titre Foncier',
      'doc.av': 'Attestation Villageoise',
      'doc.plan': 'Plan de situation',
      'doc.acd': 'Attestation de Cession',
      'msg.you': 'Vous',
      'msg.voice': 'Note vocale',
      'msg.text': 'Message',
      'msg.template': 'Bonjour {agent}, je suis intéressé(e) par « {title} » (Lot {lot}, Îlot {ilot}). Merci de me contacter pour organiser une visite.',
      'toast.sent': 'Message envoyé à {agent}',
      'toast.vocalSent': 'Note vocale envoyée à {agent}',
      'toast.reset': 'Filtres réinitialisés',
      'toast.search': '{count} bien(s) trouvé(s)',
      'toast.download': 'Téléchargement de « {name} »',
      'toast.copied': 'Numéro copié',
      'toast.call': 'Appel vers {agent}…',
      'toast.chatOpen': 'Conversation avec {agent} ouverte',
      'toast.lang': 'Langue : {lang}',

      /* Gestion des biens & des unités */
      'manage.eyebrow': 'Gestion locative',
      'manage.title': 'Gestion',
      'manage.sub': "Gérez vos biens et leurs unités en un coup d'œil.",
      'manage.mine': 'Mes biens',
      'manage.add': 'Ajouter un bien',
      'manage.manageUnits': 'Gérer les unités',
      'manage.summary': '{properties} biens · {units} unités · {vacant} vacantes',
      'manage.units': '{count} unités',
      'manage.unitOne': '1 unité',
      'manage.unitsShort': 'Unités',
      'manage.rentFrom': 'À partir de {price} / mois',
      'manage.noRent': 'Loyer à définir',
      'manage.empty.title': 'Aucun bien enregistré',
      'manage.empty.text': "Ajoutez votre premier bien pour suivre ses unités et ses loyers.",
      'manage.noUnits': 'Aucune unité enregistrée pour ce bien.',
      'manage.unitsTitle': 'Unités du bien',
      'manage.revenue': 'Revenu mensuel',
      'manage.revenueHint': 'Loyers des unités occupées',
      'manage.potential': 'Potentiel total',
      'manage.occupancy': "Taux d'occupation",
      'manage.colUnit': 'Unité',
      'manage.colRent': 'Loyer / mois',
      'manage.colStatus': 'Statut',
      'manage.close': 'Fermer',
      'add.eyebrow': 'Nouveau bien',
      'add.title': 'Ajouter un bien',
      'add.sub': 'Renseignez les informations du bien à gérer.',
      'add.name': 'Nom du bien',
      'add.namePh': 'Ex : Résidence Les Palmiers',
      'add.type': 'Type de bien',
      'add.typePh': 'Choisir un type',
      'add.commune': 'Commune',
      'add.communePh': 'Choisir une commune',
      'add.quartier': 'Quartier',
      'add.quartierPh': 'Ex : Riviera Golf',
      'add.address': 'Adresse',
      'add.addressPh': 'Ex : Rue des Jardins, Riviera Golf',
      'add.description': 'Description',
      'add.descriptionPh': 'Décrivez brièvement le bien…',
      'add.photo': 'Photo du bien',
      'add.photoHint': 'JPG ou PNG · 2 Mo max',
      'add.status': 'Statut du bien',
      'add.submit': 'Ajouter le bien',
      'add.cancel': 'Annuler',
      'add.errName': 'Nom obligatoire.',
      'add.errType': 'Type obligatoire.',
      'add.errCommune': 'Commune obligatoire.',
      'type.villa': 'Villa',
      'type.duplex': 'Duplex',
      'type.building': 'Immeuble',
      'type.commercial': 'Commercial',
      'status.rent': 'À Louer',
      'status.sale': 'En Vente',
      'status.occupied': 'Complet',
      'unit.vacant': 'Vacant',
      'unit.occupied': 'Occupé',
      'unit.reserved': 'Réservé',
      'unit.kind.apartment': 'Appartement',
      'unit.kind.shop': 'Boutique',
      'unit.kind.room': 'Chambre',
      'unit.kind.office': 'Bureau',
      'unit.kind.villa': 'Villa',
      'unit.kind.duplex': 'Duplex',
      'unit.kind.warehouse': 'Entrepôt',
      'shop.eyebrow': 'Visibilité',
      'shop.title': 'Boutique',
      'shop.sub': 'Boostez vos annonces et vendez plus vite.',
      'shop.boost7.title': 'Boost 7 jours — 5 000 FCFA',
      'shop.boost7.text': '5× plus de vues · badge « Recommandé »',
      'shop.featured.title': 'Vedette 30 jours — 15 000 FCFA',
      'shop.featured.text': 'En tête du catalogue et des recherches',
      'shop.agency.title': 'Pack Agence — 45 000 FCFA/mois',
      'shop.agency.text': 'Annonces illimitées, 5 agents, statistiques avancées',
      'shop.choose': 'Choisir',
      'shop.note': 'Les boosts sont activés immédiatement après le paiement Mobile Money.',
      'pay.eyebrow': 'Portefeuille',
      'pay.title': 'Paiement',
      'pay.sub': 'Rechargez et payez en quelques secondes, en FCFA.',
      'pay.balanceNote': 'Solde disponible · portefeuille IMMO-WORLD',
      'pay.recharge': 'Recharger',
      'pay.mainAccount': '07 XX XX XX XX · compte principal',
      'pay.connected': 'Connecté',
      'pay.mtnNote': 'Paiement marchand sécurisé',
      'pay.connect': 'Connecter',
      'pay.waveNote': 'Sans frais, transfert instantané',
      'pay.card': 'Carte bancaire',
      'pay.cardNote': 'Visa · Mastercard, paiement 3D Secure',
      'pay.add': 'Ajouter',
      'pay.note': "Transactions chiffrées. Aucun numéro de carte n'est stocké sur nos serveurs.",
      'pay.tab.wallet': 'Portefeuille',
      'pay.tab.transfer': 'Envoyer / Payer',
      /* Transferts P2P / B2B (front uniquement ; API PHP/MySQL + webhooks plus tard) */
      'transfer.title': 'Envoyer / Payer',
      'transfer.sub': 'Transférez en FCFA vers une personne ou une entreprise vérifiée.',
      'transfer.type': 'Type de transfert',
      'transfer.type.p2p': 'Particulier (Loyer / P2P)',
      'transfer.type.b2b': 'Entreprise (Agence / Services)',
      'transfer.recipient.p2p': 'Numéro +225 ou identifiant IMMO-WORLD',
      'transfer.recipient.p2pPh': '+225 07 00 00 00 00 ou IMMO-1024',
      'transfer.recipient.b2b': 'Entreprise vérifiée',
      'transfer.recipient.b2bPh': 'Choisir une entreprise',
      'transfer.amount': 'Montant (FCFA)',
      'transfer.amountPh': 'Ex : 150 000',
      'transfer.note': 'Référence / Note',
      'transfer.notePh': 'Ex : Loyer Novembre - Apt 201',
      'transfer.method': 'Moyen de paiement',
      'transfer.method.wallet': 'Portefeuille IMMO-WORLD',
      'transfer.method.walletNote': 'Débit immédiat du solde · 0 FCFA de frais',
      'transfer.method.mobileFee': 'Frais simulés 1%',
      'transfer.fee': 'Frais',
      'transfer.total': 'Total débité',
      'transfer.continue': 'Continuer',
      'transfer.err.recipient': 'Indiquez un destinataire valide.',
      'transfer.err.business': 'Choisissez une entreprise.',
      'transfer.err.amount': 'Saisissez un montant valide.',
      'transfer.err.method': 'Choisissez un moyen de paiement.',
      'transfer.err.insufficient': 'Solde portefeuille insuffisant.',
      'transfer.pin.title': 'Confirmer avec le code PIN',
      'transfer.pin.sub': "Saisissez n'importe quel code à 4 chiffres (démo).",
      'transfer.pin.label': 'Code PIN / OTP (4 chiffres)',
      'transfer.pin.confirm': 'Confirmer le paiement',
      'transfer.pin.err': 'Code PIN invalide (4 chiffres).',
      'transfer.success.sent': 'Paiement de {amount} envoyé à {name}',
      'transfer.success.wallet': 'Solde portefeuille mis à jour.',
      'transfer.quickFill': 'Suggestions',
      'transfer.biz.agence': 'Agence immobilière',
      'transfer.biz.maintenance': 'Prestataire',
      'transfer.biz.utility': 'Utilités',
      'txn.title': 'Transactions récentes',
      'txn.sub': 'Historique de vos envois, réceptions et recharges.',
      'txn.filter.all': 'Tout',
      'txn.filter.sent': 'Envoyés',
      'txn.filter.received': 'Reçus',
      'txn.filter.topup': 'Recharges',
      'txn.empty': 'Aucune transaction pour le moment.',
      'txn.receipt': 'Reçu',
      'txn.status.completed': 'Terminé',
      'txn.status.pending': 'En attente',
      'txn.type.sent': 'Envoyé',
      'txn.type.received': 'Reçu',
      'txn.type.topup': 'Recharge',
      'txn.badge.user': 'Utilisateur',
      'txn.badge.business': 'Entreprise',
      'txn.method.wallet': 'Portefeuille',
      'txn.method.orange': 'Orange Money',
      'txn.method.mtn': 'MTN MoMo',
      'txn.method.wave': 'Wave',
      'txn.method.card': 'Carte bancaire',
      'payReceipt.title': 'Reçu de paiement',
      'payReceipt.sub': 'Justificatif de transaction · IMMO-WORLD',
      'payReceipt.id': 'Transaction ID',
      'payReceipt.date': 'Date & heure',
      'payReceipt.sender': 'Expéditeur',
      'payReceipt.recipient': 'Destinataire',
      'payReceipt.channel': 'Canal de paiement',
      'payReceipt.amount': 'Montant',
      'payReceipt.fee': 'Frais',
      'payReceipt.total': 'Total débité',
      'payReceipt.status': 'Statut',
      'payReceipt.note': 'Référence / Note',
      'payReceipt.print': 'Imprimer / PDF',
      'payReceipt.copy': 'Copier le récapitulatif',
      'payReceipt.copied': 'Récapitulatif de paiement copié',
      'payReceipt.footer': 'Document généré électroniquement par IMMO-WORLD. Fait foi de paiement.',
      'payReceipt.sender.you': 'Vous (Portefeuille IMMO-WORLD)',
      'payReceipt.sender.wallet': 'Portefeuille IMMO-WORLD',
      'payReceipt.sender.orange': 'Orange Money (+225)',
      'payReceipt.sender.mtn': 'MTN MoMo (+225)',
      'payReceipt.sender.wave': 'Wave (+225)',
      'payReceipt.sender.card': 'Carte bancaire',
      'inbox.eyebrow': 'Boîte de réception',
      'inbox.title': 'Messagerie',
      'inbox.sub': 'Échangez avec les agents et propriétaires vérifiés.',
      'inbox.open': 'Ouvrir',
      'inbox.note': 'Les messages vocaux et pièces jointes sont chiffrés de bout en bout.',
      'inbox.preview.awa': '« Le duplex est toujours disponible ? » · 12 min',
      'inbox.preview.yao': '« Je peux visiter samedi à 10h. » · 1 h',
      'inbox.preview.agency': '« Voici le dossier complet du bureau. » · hier',
      'inbox.preview.fatou': '« Note vocale · 0:42 » · 2 h',
      'chat.title': 'Conversation',
      'chat.back': 'Retour à la boîte',
      'chat.property': 'Bien',
      'chat.placeholder': 'Écrivez votre message…',
      'chat.send': 'Envoyer',
      'chat.you': 'Vous',
      'chat.voiceNote': 'Note vocale',
      'chat.voice': 'Message vocal',
      'chat.sent': 'Message envoyé',
      'chat.empty': 'Aucun message pour le moment. Lancez la conversation.',
      'chat.openThread': 'Conversation avec {agent}',
      'boost.title': 'Confirmer le boost',
      'boost.sub': 'Choisissez le bien à mettre en avant et réglez le paiement.',
      'boost.property': 'Bien à booster',
      'boost.propertyPh': 'Choisir un bien',
      'boost.package': 'Formule',
      'boost.total': 'Total à payer',
      'boost.method': 'Moyen de paiement',
      'boost.walletMethod': 'Portefeuille IMMO-WORLD',
      'boost.walletBalance': 'Solde : {amount}',
      'boost.mobileOrange': 'Orange Money',
      'boost.mobileMtn': 'MTN MoMo',
      'boost.mobileWave': 'Wave',
      'boost.confirm': 'Confirmer le paiement',
      'boost.errProperty': 'Choisissez un bien à booster.',
      'boost.errMethod': 'Choisissez un moyen de paiement.',
      'boost.insufficient': 'Solde insuffisant. Rechargez votre portefeuille.',
      'boost.walletPaid': 'Paiement de {amount} effectué via le portefeuille.',
      'boost.mobilePaid': 'Paiement de {amount} via {method}.',
      'boost.success': 'Boost activé : {name}',
      'boost.pkg.boost7': 'Boost 7 jours',
      'boost.pkg.featured30': 'Vedette 30 jours',
      'boost.pkg.agency': 'Pack Agence',
      'wallet.title': 'Recharger le portefeuille',
      'wallet.sub': 'Choisissez un montant et un moyen de paiement.',
      'wallet.amount': 'Montant',
      'wallet.custom': 'Montant personnalisé (FCFA)',
      'wallet.customPh': 'Ex : 30 000',
      'wallet.method': 'Moyen de paiement',
      'wallet.submit': 'Recharger',
      'wallet.current': 'Solde actuel : {amount}',
      'wallet.newBalance': 'Nouveau solde : {amount}',
      'wallet.success': 'Portefeuille rechargé de {amount}',
      'wallet.errAmount': 'Choisissez un montant.',
      'wallet.errMethod': 'Choisissez un moyen de paiement.',
      'pay.connectTitle': 'Connecter {method}',
      'pay.connectSub': 'Saisissez le numéro {method} à associer.',
      'pay.phone': 'Numéro de téléphone',
      'pay.phonePh': '+225 07 00 00 00 00',
      'pay.connectConfirm': 'Connecter',
      'pay.connectedToast': '{method} connecté',
      'pay.disconnectedToast': '{method} déconnecté',
      'pay.disconnect': 'Déconnecter',
      'pay.errPhone': 'Numéro ivoirien invalide (10 chiffres).',
      'pay.connectHint': 'Un code de confirmation sera envoyé par SMS.',
      'pay.method.mtn': 'MTN MoMo',
      'pay.method.wave': 'Wave',
      'pay.method.orange': 'Orange Money',
      'card.title': 'Ajouter une carte',
      'card.sub': 'Vos informations sont chiffrées (démonstration).',
      'card.holder': 'Titulaire de la carte',
      'card.holderPh': 'Ex : AWA KONÉ',
      'card.number': 'Numéro de carte',
      'card.numberPh': '1234 5678 9012 3456',
      'card.expiry': 'Expiration',
      'card.expiryPh': 'MM/AA',
      'card.cvv': 'CVV',
      'card.cvvPh': '123',
      'card.submit': 'Enregistrer la carte',
      'card.saved': 'Carte enregistrée',
      'card.remove': 'Supprimer la carte',
      'card.removed': 'Carte supprimée',
      'card.rowNote': '•••• {last4} · expire {expiry}',
      'card.errHolder': 'Nom du titulaire obligatoire.',
      'card.errNumber': 'Numéro de carte invalide (16 chiffres).',
      'card.errExpiry': 'Date invalide (MM/AA).',
      'card.errCvv': 'CVV invalide (3 chiffres).',
      'comments.title': 'Commentaires',
      'comments.sub': 'Avis et questions sur ce bien.',
      'comments.placeholder': 'Ajouter un commentaire…',
      'comments.post': 'Publier',
      'comments.empty': 'Aucun commentaire pour le moment.',
      'comments.one': '1 commentaire',
      'comments.count': '{count} commentaires',
      'comments.posted': 'Commentaire publié',
      'comments.you': 'Vous',
      'comments.now': "à l'instant",
      'comments.errEmpty': 'Écrivez un commentaire avant de publier.',
      'tenant.title': 'Ajouter un locataire',
      'tenant.sub': 'Enregistrez un locataire et les informations de son bail.',
      'tenant.add': 'Ajouter un locataire',
      'tenant.name': 'Nom complet',
      'tenant.namePh': 'Ex : Fatou Diallo',
      'tenant.phone': 'Téléphone',
      'tenant.phonePh': '+225 07 00 00 00 00',
      'tenant.property': 'Bien / unité attribué',
      'tenant.propertyPh': 'Choisir un bien',
      'tenant.start': 'Début du bail',
      'tenant.end': 'Fin du bail (facultatif)',
      'tenant.status': 'Statut du bail',
      'tenant.lease.active': 'Actif',
      'tenant.lease.expiring': 'Expire bientôt',
      'tenant.lease.expired': 'Expiré',
      'tenant.lease.short.active': 'Actif',
      'tenant.lease.short.expiring': 'Bientôt',
      'tenant.lease.short.expired': 'Expiré',
      'tenant.lease.unknown': 'Sans échéance',
      'tenant.lease.dates': 'Bail : {start} → {end}',
      'tenant.lease.openEnd': 'Bail : depuis {start}',
      'tenant.rent': 'Loyer mensuel (FCFA)',
      'tenant.rentPh': 'Ex : 150 000',
      'tenant.submit': 'Ajouter le locataire',
      'tenant.saved': 'Locataire ajouté : {name}',
      'tenant.removed': 'Locataire supprimé',
      'tenant.remove': 'Retirer',
      'tenant.listTitle': 'Locataires',
      'tenant.summary': '{count} locataires · {rent} / mois',
      'tenant.summaryOne': '1 locataire · {rent} / mois',
      'tenant.errName': 'Nom obligatoire.',
      'tenant.errPhone': 'Numéro ivoirien invalide (10 chiffres).',
      'tenant.errProperty': 'Bien obligatoire.',
      'tenant.errStart': 'Date de début obligatoire.',
      'tenant.errRent': 'Loyer obligatoire.',
      'tenant.none': "Aucun bien disponible. Ajoutez d'abord un bien.",
      'doc.planCad': 'Plan cadastral',
      'doc.contrat': 'Contrat type de bail',
      'modal.preview': 'Aperçu',
      'modal.previewTitle': 'Aperçu du document',
      'manage.stat.active': 'Annonces en ligne',
      'manage.stat.views': 'Vues cette semaine',
      'manage.stat.contacts': 'Contacts reçus',
      'manage.stat.visits': 'Visites planifiées',
      'manage.spark.title': 'Vues des 7 derniers jours',
      'manage.row.villaMeta': '2 140 vues · 36 contacts · 3 visites',
      'manage.row.newMessages': '5 nouveaux messages',
      'manage.row.lastContact': 'Dernier contact il y a 12 min',
      'manage.open': 'Ouvrir',
      'manage.tabsLabel': 'Sections de gestion',
      'manage.tab.properties': 'Biens & unités',
      'manage.tab.ledger': 'Suivi des loyers',
      'manage.tab.maintenance': 'Maintenance',
      'ledger.title': 'Suivi des loyers',
      'ledger.sub': 'Matrice de recouvrement sur 12 mois · cliquez une case pour changer son statut.',
      'ledger.colTenant': 'Locataire',
      'ledger.paid': 'Payé',
      'ledger.pending': 'En attente',
      'ledger.overdue': 'En retard',
      'ledger.none': '—',
      'ledger.kpi.collected': 'Total encaissé',
      'ledger.kpi.due': 'En attente / En retard',
      'ledger.kpi.rate': 'Taux de recouvrement',
      'ledger.cellLabel': '{tenant} · {month} · {status}',
      'ledger.empty': 'Aucun locataire actif',
      'ledger.emptyHint': 'Ajoutez un locataire pour suivre ses loyers mois par mois.',
      'ledger.hint': 'Cliquez une case pour alterner : Payé → En attente → En retard → —',
      'ledger.swipe': '← Faites défiler les mois →',
      'ledger.receipt': 'Quittance',
      'ledger.receiptLabel': 'Ouvrir la quittance de {tenant} — {month}',
      /* Quittance de loyer : document imprimable (API à brancher plus tard). */
      'receipt.title': 'Quittance de Loyer',
      'receipt.sub': 'Justificatif officiel de paiement · IMMO-WORLD',
      'receipt.ref': 'Référence',
      'receipt.issueDate': "Date d'émission",
      'receipt.issuer': 'Bailleur / Agence',
      'receipt.agency': 'IMMO-WORLD — Agence immobilière',
      'receipt.agencyAddress': 'Cocody, Abidjan · Côte d’Ivoire',
      'receipt.agencyContact': '+225 27 22 45 67 89 · contact@immo-world.ci',
      'receipt.tenant': 'Locataire',
      'receipt.property': 'Bien / Unité',
      'receipt.commune': 'Commune / Ville',
      'receipt.period': 'Période facturée',
      'receipt.amount': 'Montant payé',
      'receipt.method': 'Moyen de paiement',
      'receipt.method.mobile': 'Mobile Money',
      'receipt.method.wallet': 'Portefeuille / Wallet',
      'receipt.method.cash': 'Espèces',
      'receipt.stamp': 'Payé intégralement',
      'receipt.print': 'Imprimer / PDF',
      'receipt.copy': 'Copier le récapitulatif',
      'receipt.copied': 'Récapitulatif de quittance copié',
      'receipt.phone': 'Téléphone',
      'receipt.footer': 'Document généré électroniquement par IMMO-WORLD. Fait foi de paiement.',
      /* Dépenses & rendement net */
      'manage.tab.expenses': 'Dépenses',
      'manage.tab.kyc': 'Vérifications KYC',
      'kycAdmin.demoBadge': 'Démo',
      'kycAdmin.banner': "Mode Démo Admin — Prototype frontend uniquement. En production, cet espace est strictement réservé aux administrateurs authentifiés (role = 'admin').",
      'kycAdmin.title': 'Vérifications KYC',
      'kycAdmin.summary': '{total} soumission(s) · {pending} en attente',
      'kycAdmin.kpi.total': 'Total soumissions',
      'kycAdmin.kpi.pending': 'En attente',
      'kycAdmin.kpi.verified': 'Vérifiés',
      'kycAdmin.kpi.rejected': 'Rejetés',
      'kycAdmin.filter.all': 'Tous',
      'kycAdmin.filter.pending': 'En attente',
      'kycAdmin.filter.verified': 'Vérifiés',
      'kycAdmin.filter.rejected': 'Rejetés',
      'kycAdmin.empty': 'Aucune soumission',
      'kycAdmin.emptyHint': "Les nouvelles demandes d'inscription apparaîtront ici.",
      'kycAdmin.review': 'Examiner',
      'kycAdmin.status.pending': 'En attente',
      'kycAdmin.status.verified': 'Vérifié',
      'kycAdmin.status.rejected': 'Rejeté',
      'kycAdmin.role.bailleur': 'Bailleur',
      'kycAdmin.role.agence': 'Agence',
      'kycAdmin.role.locataire': 'Locataire',
      'kycAdmin.doc.selfie': 'Selfie / Photo de profil',
      'kycAdmin.doc.document': "Pièce d'identité",
      'kycAdmin.doc.noPreview': 'Aucun aperçu disponible',
      'kycAdmin.modal.title': 'Examen KYC',
      'kycAdmin.modal.sub': 'Vérifiez les informations et les documents du demandeur.',
      'kycAdmin.field.name': 'Nom',
      'kycAdmin.field.role': 'Rôle',
      'kycAdmin.field.phone': 'Téléphone',
      'kycAdmin.field.idType': "Type de pièce",
      'kycAdmin.field.idNumber': "Numéro de pièce",
      'kycAdmin.field.commune': 'Commune / Quartier',
      'kycAdmin.field.submitted': 'Soumis le',
      'kycAdmin.idType.cni': 'CNI',
      'kycAdmin.idType.passport': 'Passeport',
      'kycAdmin.idType.residence': "Carte de séjour",
      'kycAdmin.approve': 'Approuver',
      'kycAdmin.reject': 'Rejeter',
      'kycAdmin.rejectReason': 'Motif du rejet',
      'kycAdmin.rejectReasonPh': 'Choisir ou saisir un motif',
      'kycAdmin.reason.blurry': 'Document flou / illisible',
      'kycAdmin.reason.expired': "Pièce expirée",
      'kycAdmin.reason.mismatch': 'Nom / informations non concordants',
      'kycAdmin.reason.missing': 'Document manquant',
      'kycAdmin.reason.other': 'Autre (préciser)',
      'kycAdmin.reason.customPh': 'Précisez le motif...',
      'kycAdmin.toast.approved': 'KYC approuvé pour {name}.',
      'kycAdmin.toast.rejected': 'KYC rejeté pour {name}.',
      'kycAdmin.toast.needReason': 'Veuillez indiquer un motif de rejet.',
      'kycAdmin.reviewedAt': 'Traité le',
      'kycAdmin.rejectionReason': 'Motif du rejet',
      'exp.title': 'Dépenses & rendement',
      'exp.add': 'Ajouter une dépense',
      'exp.swipeHint': '← Faites défiler les dépenses →',
      'exp.empty': 'Aucune dépense enregistrée',
      'exp.emptyHint': 'Ajoutez une dépense pour calculer votre rendement net.',
      'exp.summary': '{count} dépenses · {total} au total',
      'exp.summaryOne': '1 dépense · {total} au total',
      'exp.kpi.collected': 'Loyers encaissés',
      'exp.kpi.expenses': 'Total dépenses',
      'exp.kpi.net': 'Flux de trésorerie net',
      'exp.form.property': 'Bien / unité',
      'exp.form.propertyPh': 'Choisir un bien',
      'exp.form.category': 'Catégorie',
      'exp.form.amount': 'Montant (FCFA)',
      'exp.form.amountPh': 'Ex : 85 000',
      'exp.form.date': 'Date',
      'exp.form.desc': 'Description',
      'exp.form.descPh': "Ex : Facture CIE d'octobre",
      'exp.form.submit': 'Enregistrer la dépense',
      'exp.cat.maintenance': 'Entretien & réparations',
      'exp.cat.utilities': 'Électricité / Eau (CIE/SODECI)',
      'exp.cat.security': 'Sécurité & nettoyage',
      'exp.cat.tax': 'Taxe foncière',
      'exp.cat.other': 'Autre',
      'exp.col.date': 'Date',
      'exp.col.property': 'Bien',
      'exp.col.category': 'Catégorie',
      'exp.col.description': 'Description',
      'exp.col.amount': 'Montant',
      'exp.col.action': 'Action',
      'exp.delete': 'Supprimer',
      'exp.saved': 'Dépense enregistrée',
      'exp.deleted': 'Dépense supprimée',
      'exp.err.property': 'Choisissez un bien.',
      'exp.err.amount': 'Montant obligatoire.',
      'exp.err.date': 'Date obligatoire.',
      'month.0': 'Janv.', 'month.1': 'Févr.', 'month.2': 'Mars', 'month.3': 'Avr.',
      'month.4': 'Mai', 'month.5': 'Juin', 'month.6': 'Juil.', 'month.7': 'Août',
      'month.8': 'Sept.', 'month.9': 'Oct.', 'month.10': 'Nov.', 'month.11': 'Déc.',
      'maint.title': 'Maintenance',
      'maint.sub': "Suivez les demandes d'intervention de vos unités.",
      'maint.add': 'Nouveau ticket',
      'maint.summary': '{count} tickets · {urgent} urgent(s)',
      'maint.summaryOne': '1 ticket · {urgent} urgent',
      'maint.priority.urgent': 'Urgent',
      'maint.priority.normal': 'Normal',
      'maint.priority.low': 'Faible',
      'maint.status.open': 'Ouvert',
      'maint.status.progress': 'En cours',
      'maint.status.resolved': 'Résolu',
      'maint.empty': 'Aucun ticket de maintenance',
      'maint.emptyHint': 'Créez un ticket pour signaler un problème dans une unité.',
      'maint.form.title': 'Nouveau ticket',
      'maint.form.sub': "Décrivez le problème et l'unité concernée.",
      'maint.form.issue': 'Problème',
      'maint.form.issuePh': 'Ex : Climatisation en panne',
      'maint.form.property': 'Bien / unité',
      'maint.form.propertyPh': 'Choisir un bien',
      'maint.form.priority': 'Priorité',
      'maint.form.date': 'Date signalée',
      'maint.form.desc': 'Description (facultatif)',
      'maint.form.descPh': 'Détails, accès, contact sur place…',
      'maint.form.submit': 'Créer le ticket',
      'maint.saved': 'Ticket créé : {issue}',
      'maint.errIssue': 'Indiquez le problème.',
      'maint.errProperty': 'Choisissez un bien.',
      'maint.errDate': 'Date obligatoire.',
      'footer.contactTitle': 'Contact',
      'footer.contactSub': 'Notre équipe vous répond 7j/7 depuis Abidjan.',
      'footer.hq': 'Siège',
      'footer.hqValue': "Cocody Riviera, Abidjan — Côte d'Ivoire",
      'footer.phone': 'Assistance',
      'footer.email': 'E-mail',
      'footer.hours': 'Horaires',
      'footer.hoursValue': 'Lun–Dim · 8h – 20h',
      'footer.form.title': 'Demande rapide',
      'footer.form.name': 'Nom complet',
      'footer.form.namePh': 'Ex : Awa Koné',
      'footer.form.phone': 'Téléphone',
      'footer.form.message': 'Votre message',
      'footer.form.messagePh': 'Comment pouvons-nous vous aider ?',
      'footer.form.submit': 'Envoyer la demande',
      'footer.sent': 'Demande envoyée. Nous revenons vers vous rapidement.',
      'footer.errMessage': 'Écrivez votre message.',
      'footer.termsTitle': "Conditions d'utilisation",
      'footer.termsSub': "Contrat de service SaaS immobilier · Côte d'Ivoire",
      'footer.privacyTitle': 'Confidentialité',
      'footer.privacySub': 'Protection des données & conformité ARTCI',
      'footer.legalUpdated': 'Dernière mise à jour : janvier 2026',
      'footer.close': 'Fermer',
      'cta.boost7': 'Boost 7 jours',
      'cta.featured30': 'Vedette 30 jours',
      'cta.agency': 'Pack Agence',
      'cta.recharge': 'Recharger le portefeuille',
      'cta.connectMtn': 'Connecter MTN MoMo',
      'cta.connectWave': 'Connecter Wave',
      'cta.addCard': 'Ajouter une carte',
      'toast.demo': '« {name} » : parcours de démonstration',
      'footer.listings': 'Annonces',
      'footer.terms': 'Conditions',
      'footer.privacy': 'Confidentialité',
      'footer.contact': 'Contact',
      'toast.propertyAdded': 'Bien « {name} » ajouté'
    },

    en: {
      'brand.tagline': "Real estate · Côte d'Ivoire",
      'nav.addProperty': 'Property',
      'nav.addTenant': 'Tenant',
      'pwa.install': 'Install app',
      'pwa.bannerSub': 'Quick access, even offline',
      'pwa.installAction': 'Install',
      'pwa.dismiss': 'Dismiss',
      'pwa.installed': 'App installed.',
      'hero.eyebrow': "Real estate platform — Côte d'Ivoire",
      'hero.title': 'Find your next <span class="text-gradient">home</span> with confidence.',
      'hero.sub': 'Verified villas, apartments and offices in Abidjan and across the country. Contact agents in one click and pay in FCFA — no unnecessary middlemen.',
      'hero.stat1': 'verified listings',
      'hero.stat2': 'cities covered',
      'hero.stat3': 'client satisfaction',
      'search.pays': 'Country',
      'search.ville': 'City',
      'search.commune': 'Commune',
      'search.quartier': 'Neighbourhood',
      'search.prix': 'Max price',
      'search.allCities': 'All cities',
      'search.allCommunes': 'All communes',
      'search.quartierPlaceholder': 'e.g. Riviera Golf',
      'search.prixPlaceholder': 'e.g. 500,000',
      'search.submit': 'Search',
      'search.reset': 'Reset',
      'trust.1.title': 'Verified listings',
      'trust.1.text': 'Documents checked by our agents',
      'trust.2.title': 'Mobile Money payment',
      'trust.2.text': 'Orange, MTN, Wave & bank card',
      'trust.3.title': 'Support 7 days a week',
      'trust.3.text': 'A team based in Abidjan',
      'catalog.title': 'Available properties',
      'catalog.found': "properties found · Côte d'Ivoire",
      'catalog.showingPre': 'Showing',
      'catalog.showingPost': 'properties',
      'catalog.nearMe': 'Use my location',
      'catalog.nearMeActive': 'Location active',
      'catalog.view.list': 'List',
      'catalog.view.map': 'Map',
      'catalog.mapHint': 'Click a marker to view property details.',
      'catalog.distance': 'Distance',
      'catalog.kmAway': '{km} km away',
      'catalog.locating': 'Getting your location...',
      'catalog.locationDenied': 'Location unavailable. Showing distances from Plateau (Abidjan).',
      'catalog.locationReady': 'Properties sorted from nearest to farthest.',
      'catalog.mapNoResults': 'No properties to show on the map for these filters.',
      'card.details': 'View details',
      'pd.gallery': 'Gallery',
      'pd.features': 'Features',
      'pd.surface': 'Surface',
      'pd.bedrooms': 'Bedrooms',
      'pd.rooms': 'Rooms',
      'pd.bathrooms': 'Bathrooms',
      'pd.description': 'Description',
      'pd.amenities': 'Amenities',
      'pd.location': 'Location',
      'pd.nearby': 'Nearby',
      'pd.openMaps': 'Open in Google Maps',
      'pd.agent': 'Real estate agent',
      'pd.whatsapp': 'WhatsApp',
      'pd.schedule': 'Schedule a Visit',
      'pd.date': 'Preferred date',
      'pd.slot': 'Time slot',
      'pd.slotMorning': 'Morning (9am – 12pm)',
      'pd.slotAfternoon': 'Afternoon (12pm – 5pm)',
      'pd.slotEvening': 'Evening (5pm – 7pm)',
      'pd.visitorName': 'Visitor name',
      'pd.phone': 'Phone',
      'pd.confirmVisit': 'Confirm visit',
      'pd.verified': 'Verified listing',
      'pd.perMonth': '/month',
      'pd.visitSaved': 'Visit scheduled! We will contact you shortly.',
      'pd.errName': 'Enter your full name.',
      'pd.errDate': 'Choose a date.',
      'pd.amenity.security': '24/7 Security',
      'pd.amenity.generator': 'Backup Power',
      'pd.amenity.pool': 'Swimming Pool',
      'pd.amenity.parking': 'Parking',
      'pd.amenity.fiber': 'Fiber Internet',
      'pd.amenity.ac': 'Air Conditioning',
      'filter.all': 'All',
      'filter.sale': 'For sale',
      'filter.rent': 'For rent',
      'empty.title': 'No property matches your search',
      'empty.text': 'Try another commune, a wider neighbourhood or a higher budget.',
      'empty.reset': 'Reset filters',
      'property.1.title': 'Modern 5-room villa',
      'property.1.desc': 'Contemporary villa with pool, double garage and landscaped garden, close to Riviera international schools.',
      'property.2.title': 'Premium 3-room apartment',
      'property.2.desc': 'Bright 4th-floor apartment with balcony, fitted kitchen and secure parking in Zone 4.',
      'property.3.title': 'Cosy furnished studio',
      'property.3.desc': 'Fully furnished studio, ideal for a young professional, 5 minutes from Plateau and public transport.',
      'property.4.title': 'Duplex with pool',
      'property.4.desc': 'Upscale duplex with private pool, panoramic terrace and premium finishes in Bingerville.',
      'property.5.title': '4-room family house',
      'property.5.desc': 'Family house on titled land with spacious yard, garage and a quiet neighbourhood in Niangon Sud.',
      'property.6.title': 'Furnished open-space office',
      'property.6.desc': 'Air-conditioned open-space office floor, 2 meeting rooms and fibre internet, in the heart of Cité Administrative.',
      'property.7.title': 'Modern apartment in a white residence',
      'property.7.desc': 'Bright 3-room apartment in a secure white residence in Riviera Palmeraie, with balcony, fitted open kitchen and private parking.',
      'property.8.title': 'Contemporary architectural duplex',
      'property.8.desc': 'Architect-designed duplex with generous volumes in Zone 4: double living room, terrace, fitted kitchen and two secure parking spaces.',
      'property.9.title': 'Executive family duplex',
      'property.9.desc': 'Spacious family duplex in Bingerville with a large living room, three bedrooms, private yard and garage, in a quiet, leafy neighbourhood.',
      'property.10.title': 'Luxury illuminated villa with terrace',
      'property.10.desc': 'Exceptional villa in the heart of the Ambassades district: vast reception rooms, master suite, illuminated terrace, pool and double garage.',
      'property.11.title': 'Modern two-story villa',
      'property.11.desc': 'Contemporary two-story villa between Assinie and Grand-Bassam, with an open living area facing the terrace, four bedrooms and direct lagoon access.',
      'card.sale': 'For Sale',
      'card.rent': 'For Rent',
      'card.like': 'Like',
      'card.comment': 'Comment',
      'card.files': 'Files',
      'card.call': 'Call',
      'card.lot': 'Lot',
      'card.ilot': 'Block',
      'tab.inscription': 'Sign up',
      'tab.boutique': 'Store',
      'tab.paiement': 'Payment',
      'tab.tableaux': 'Dashboards',
      'tab.gestion': 'Management',
      'tab.messagerie': 'Messages',
      'reg.eyebrow': 'Personal space',
      'reg.title': 'Sign up',
      'reg.sub': 'Join the Ivorian real estate community in 2 minutes.',
      'reg.modeRegister': 'Create account',
      'reg.modeLogin': 'Log in',
      'reg.roleLabel': 'I am signing up as',
      'reg.roleBailleur': 'Landlord',
      'reg.roleBailleurSub': 'Owner',
      'reg.roleAgence': 'Agency',
      'reg.roleAgenceSub': 'Professional',
      'reg.roleLocataire': 'Tenant',
      'reg.roleLocataireSub': 'Renter',
      'reg.hint.bailleur': 'List your properties and track your rent with ease.',
      'reg.hint.agence': 'Manage your portfolio, agents and listings in one place.',
      'reg.hint.locataire': 'Get alerts as soon as a property matches your budget.',
      'reg.fullName': 'Full name',
      'reg.fullNamePh': 'e.g. Awa Koné',
      'reg.phone': 'Phone number',
      'reg.phonePh': '07 08 45 12 90',
      'reg.cni': 'ID / Passport number',
      'reg.cniPh': 'CI00123456789',
      'reg.commune': 'Commune',
      'reg.communePh': 'Select a commune',
      'reg.quartier': 'Neighbourhood',
      'reg.quartierPh': 'e.g. Riviera Golf',
      'reg.lot': 'Lot number',
      'reg.lotPh': 'e.g. 142',
      'reg.ilot': 'Block number',
      'reg.ilotPh': 'e.g. 27',
      'reg.password': 'Password',
      'reg.passwordPh': 'At least 8 characters',
      'reg.showPassword': 'Show password',
      'reg.hidePassword': 'Hide password',
      'reg.photo': 'Profile photo',
      'reg.photoHint': 'JPG or PNG · max 2 MB',
      'reg.doc': 'ID document',
      'reg.docHint': 'ID or passport · JPG, PNG or PDF',
      'reg.choose': 'Choose',
      'reg.remove': 'Remove',
      'reg.image': 'Image',
      'reg.pdf': 'PDF',
      'reg.consent': 'I accept the terms of use and the privacy policy.',
      'reg.submit': 'Create my account',
      'reg.login': 'Log in',
      'reg.hint': 'An Ivorian phone number (+225) is all you need to create an account. No sign-up fee.',
      'reg.errRequired': 'Required field.',
      'reg.errPhone': 'Invalid Ivorian number (10 digits).',
      'reg.errPassword': 'At least 8 characters.',
      'reg.errConsent': 'Please accept the terms.',
      'reg.uploadType': 'Unsupported file type.',
      'reg.uploadSize': 'File too large (max 2 MB).',
      'reg.uploadPhotoDone': 'Photo added.',
      'reg.uploadDocDone': 'Document added.',
      'reg.uploadRemoved': 'File removed.',
      'reg.success': '{role} account created successfully.',
      'reg.loginSuccess': 'Signed in successfully. Welcome!',
      'kyc.editReupload': 'Re-upload / Edit',
      'kyc.registerAnother': 'Register another account',
      'kyc.profileCard': 'Identity verification status',
      'kyc.progressTimeline': 'Verification progress',
      'kyc.pendingReview': 'Pending review',
      'kyc.applicantName': 'Name',
      'kyc.applicantRole': 'Role',
      'kyc.applicantPhone': 'Phone',
      'kyc.applicantId': 'ID / Passport number',
      'kyc.step1': '1. Document uploaded',
      'kyc.step2': '2. Admin review',
      'kyc.step3': '3. Account verified',
      'modal.cancel': 'Cancel',
      'modal.send': 'Send',
      'modal.close': 'Close',
      'modal.messageTitle': 'Send a message',
      'modal.recipient': 'Recipient',
      'modal.messageLabel': 'Your message',
      'modal.voiceTitle': 'Voice comment',
      'modal.voiceIdle': 'Tap to record',
      'modal.recording': 'Recording…',
      'modal.voiceHint': 'Describe your budget, preferred viewing date and questions. (Demo: simulated recording.)',
      'modal.voiceSend': 'Send voice note',
      'modal.filesTitle': 'Property documents',
      'modal.filesVerified': 'Verified file',
      'modal.verified': 'Verified',
      'modal.download': 'Download',
      'modal.docsHint': 'Documents checked by our agents before the listing went live.',
      'modal.callTitle': 'Contact the agent',
      'modal.callAudio': 'Audio Call',
      'modal.callVideo': 'Video Call',
      'modal.callCopy': 'Copy number',
      'modal.callHint': 'Verified direct line — replies within 2 hours. Video calls open in WhatsApp.',
      'modal.verifiedAgent': 'Verified agent',
      'doc.tf': 'Land Title',
      'doc.av': 'Village Certificate',
      'doc.plan': 'Site Plan',
      'doc.acd': 'Transfer Certificate',
      'msg.you': 'You',
      'msg.voice': 'Voice note',
      'msg.text': 'Message',
      'msg.template': "Hello {agent}, I'm interested in “{title}” (Lot {lot}, Block {ilot}). Please contact me to arrange a viewing.",
      'toast.sent': 'Message sent to {agent}',
      'toast.vocalSent': 'Voice note sent to {agent}',
      'toast.reset': 'Filters reset',
      'toast.search': '{count} property(ies) found',
      'toast.download': 'Downloading “{name}”',
      'toast.copied': 'Number copied',
      'toast.call': 'Calling {agent}…',
      'toast.chatOpen': 'Conversation with {agent} opened',
      'toast.lang': 'Language: {lang}',

      /* Property & unit management */
      'manage.eyebrow': 'Rental management',
      'manage.title': 'Management',
      'manage.sub': 'Manage your properties and their units at a glance.',
      'manage.mine': 'My properties',
      'manage.add': 'Add a property',
      'manage.manageUnits': 'Manage units',
      'manage.summary': '{properties} properties · {units} units · {vacant} vacant',
      'manage.units': '{count} units',
      'manage.unitOne': '1 unit',
      'manage.unitsShort': 'Units',
      'manage.rentFrom': 'From {price} / month',
      'manage.noRent': 'Rent to be set',
      'manage.empty.title': 'No properties yet',
      'manage.empty.text': 'Add your first property to track its units and rent.',
      'manage.noUnits': 'No units recorded for this property.',
      'manage.unitsTitle': 'Property units',
      'manage.revenue': 'Monthly revenue',
      'manage.revenueHint': 'Rent from occupied units',
      'manage.potential': 'Total potential',
      'manage.occupancy': 'Occupancy rate',
      'manage.colUnit': 'Unit',
      'manage.colRent': 'Rent / month',
      'manage.colStatus': 'Status',
      'manage.close': 'Close',
      'add.eyebrow': 'New property',
      'add.title': 'Add a property',
      'add.sub': 'Fill in the details of the property to manage.',
      'add.name': 'Property name',
      'add.namePh': 'e.g. Les Palmiers Residence',
      'add.type': 'Property type',
      'add.typePh': 'Choose a type',
      'add.commune': 'Commune',
      'add.communePh': 'Choose a commune',
      'add.quartier': 'Neighbourhood',
      'add.quartierPh': 'e.g. Riviera Golf',
      'add.address': 'Address',
      'add.addressPh': 'e.g. Rue des Jardins, Riviera Golf',
      'add.description': 'Description',
      'add.descriptionPh': 'Briefly describe the property…',
      'add.photo': 'Property photo',
      'add.photoHint': 'JPG or PNG · max 2 MB',
      'add.status': 'Property status',
      'add.submit': 'Add property',
      'add.cancel': 'Cancel',
      'add.errName': 'Name required.',
      'add.errType': 'Type required.',
      'add.errCommune': 'Commune required.',
      'type.villa': 'Villa',
      'type.duplex': 'Duplex',
      'type.building': 'Apartment Building',
      'type.commercial': 'Commercial',
      'status.rent': 'For Rent',
      'status.sale': 'For Sale',
      'status.occupied': 'Fully Occupied',
      'unit.vacant': 'Vacant',
      'unit.occupied': 'Occupied',
      'unit.reserved': 'Reserved',
      'unit.kind.apartment': 'Apartment',
      'unit.kind.shop': 'Shop',
      'unit.kind.room': 'Room',
      'unit.kind.office': 'Office',
      'unit.kind.villa': 'Villa',
      'unit.kind.duplex': 'Duplex',
      'unit.kind.warehouse': 'Warehouse',
      'shop.eyebrow': 'Visibility',
      'shop.title': 'Store',
      'shop.sub': 'Boost your listings and sell faster.',
      'shop.boost7.title': '7-day Boost — 5,000 FCFA',
      'shop.boost7.text': '5× more views · “Recommended” badge',
      'shop.featured.title': '30-day Featured — 15,000 FCFA',
      'shop.featured.text': 'Top of the catalogue and search results',
      'shop.agency.title': 'Agency Pack — 45,000 FCFA/month',
      'shop.agency.text': 'Unlimited listings, 5 agents, advanced statistics',
      'shop.choose': 'Choose',
      'shop.note': 'Boosts are activated immediately after Mobile Money payment.',
      'pay.eyebrow': 'Wallet',
      'pay.title': 'Payment',
      'pay.sub': 'Top up and pay in seconds, in FCFA.',
      'pay.balanceNote': 'Available balance · IMMO-WORLD wallet',
      'pay.recharge': 'Top up',
      'pay.mainAccount': '07 XX XX XX XX · main account',
      'pay.connected': 'Connected',
      'pay.mtnNote': 'Secure merchant payment',
      'pay.connect': 'Connect',
      'pay.waveNote': 'No fees, instant transfer',
      'pay.card': 'Bank card',
      'pay.cardNote': 'Visa · Mastercard, 3D Secure payment',
      'pay.add': 'Add',
      'pay.note': 'Encrypted transactions. No card number is stored on our servers.',
      'pay.tab.wallet': 'Wallet & Methods',
      'pay.tab.transfer': 'Send / Pay',
      /* P2P / B2B transfers (frontend only; PHP/MySQL + gateway webhooks later) */
      'transfer.title': 'Send / Pay',
      'transfer.sub': 'Transfer FCFA to a person or a verified business.',
      'transfer.type': 'Transfer type',
      'transfer.type.p2p': 'User-to-User (Rent / P2P)',
      'transfer.type.b2b': 'User-to-Business (Agency / Services)',
      'transfer.recipient.p2p': '+225 phone number or IMMO-WORLD User ID',
      'transfer.recipient.p2pPh': '+225 07 00 00 00 00 or IMMO-1024',
      'transfer.recipient.b2b': 'Verified business',
      'transfer.recipient.b2bPh': 'Choose a business',
      'transfer.amount': 'Amount (FCFA)',
      'transfer.amountPh': 'e.g. 150,000',
      'transfer.note': 'Reference / Note',
      'transfer.notePh': 'e.g. Rent November - Apt 201',
      'transfer.method': 'Payment method',
      'transfer.method.wallet': 'IMMO-WORLD Wallet',
      'transfer.method.walletNote': 'Instant wallet debit · 0 FCFA fee',
      'transfer.method.mobileFee': 'Simulated 1% fee',
      'transfer.fee': 'Fee',
      'transfer.total': 'Total debit',
      'transfer.continue': 'Continue',
      'transfer.err.recipient': 'Enter a valid recipient.',
      'transfer.err.business': 'Choose a business.',
      'transfer.err.amount': 'Enter a valid amount.',
      'transfer.err.method': 'Choose a payment method.',
      'transfer.err.insufficient': 'Insufficient wallet balance.',
      'transfer.pin.title': 'Confirm with security PIN',
      'transfer.pin.sub': 'Enter any 4-digit code (frontend demo).',
      'transfer.pin.label': 'PIN / OTP code (4 digits)',
      'transfer.pin.confirm': 'Confirm payment',
      'transfer.pin.err': 'Invalid PIN (4 digits).',
      'transfer.success.sent': 'Payment of {amount} sent to {name}',
      'transfer.success.wallet': 'Wallet balance updated.',
      'transfer.quickFill': 'Suggestions',
      'transfer.biz.agence': 'Real estate agency',
      'transfer.biz.maintenance': 'Contractor',
      'transfer.biz.utility': 'Utility',
      'txn.title': 'Recent transactions',
      'txn.sub': 'History of your sent, received, and top-up payments.',
      'txn.filter.all': 'All',
      'txn.filter.sent': 'Sent',
      'txn.filter.received': 'Received',
      'txn.filter.topup': 'Top-Up',
      'txn.empty': 'No transactions yet.',
      'txn.receipt': 'Receipt',
      'txn.status.completed': 'Completed',
      'txn.status.pending': 'Pending',
      'txn.type.sent': 'Sent',
      'txn.type.received': 'Received',
      'txn.type.topup': 'Top-Up',
      'txn.badge.user': 'User',
      'txn.badge.business': 'Business',
      'txn.method.wallet': 'Wallet',
      'txn.method.orange': 'Orange Money',
      'txn.method.mtn': 'MTN MoMo',
      'txn.method.wave': 'Wave',
      'txn.method.card': 'Bank card',
      'payReceipt.title': 'Payment Receipt',
      'payReceipt.sub': 'Transaction certificate · IMMO-WORLD',
      'payReceipt.id': 'Transaction ID',
      'payReceipt.date': 'Date & time',
      'payReceipt.sender': 'Sender',
      'payReceipt.recipient': 'Recipient',
      'payReceipt.channel': 'Payment channel',
      'payReceipt.amount': 'Amount',
      'payReceipt.fee': 'Fee',
      'payReceipt.total': 'Total debited',
      'payReceipt.status': 'Status',
      'payReceipt.note': 'Reference / Note',
      'payReceipt.print': 'Print / Save PDF',
      'payReceipt.copy': 'Copy receipt summary',
      'payReceipt.copied': 'Payment receipt summary copied',
      'payReceipt.footer': 'Electronically generated by IMMO-WORLD. Valid proof of payment.',
      'payReceipt.sender.you': 'You (IMMO-WORLD Wallet)',
      'payReceipt.sender.wallet': 'IMMO-WORLD Wallet',
      'payReceipt.sender.orange': 'Orange Money (+225)',
      'payReceipt.sender.mtn': 'MTN MoMo (+225)',
      'payReceipt.sender.wave': 'Wave (+225)',
      'payReceipt.sender.card': 'Bank card',
      'inbox.eyebrow': 'Inbox',
      'inbox.title': 'Messages',
      'inbox.sub': 'Chat with verified agents and owners.',
      'inbox.open': 'Open',
      'inbox.note': 'Voice messages and attachments are end-to-end encrypted.',
      'inbox.preview.awa': '"Is the duplex still available?" · 12 min ago',
      'inbox.preview.yao': '"I can visit on Saturday at 10 AM." · 1 hr ago',
      'inbox.preview.agency': '"Here is the complete office file." · yesterday',
      'inbox.preview.fatou': '"Voice note · 0:42" · 2 hrs ago',
      'chat.title': 'Conversation',
      'chat.back': 'Back to inbox',
      'chat.property': 'Property',
      'chat.placeholder': 'Type your message…',
      'chat.send': 'Send',
      'chat.you': 'You',
      'chat.voiceNote': 'Voice note',
      'chat.voice': 'Voice message',
      'chat.sent': 'Message sent',
      'chat.empty': 'No messages yet. Start the conversation.',
      'chat.openThread': 'Conversation with {agent}',
      'boost.title': 'Confirm the boost',
      'boost.sub': 'Pick the property to feature and complete the payment.',
      'boost.property': 'Property to boost',
      'boost.propertyPh': 'Choose a property',
      'boost.package': 'Package',
      'boost.total': 'Total due',
      'boost.method': 'Payment method',
      'boost.walletMethod': 'IMMO-WORLD wallet',
      'boost.walletBalance': 'Balance: {amount}',
      'boost.mobileOrange': 'Orange Money',
      'boost.mobileMtn': 'MTN MoMo',
      'boost.mobileWave': 'Wave',
      'boost.confirm': 'Confirm payment',
      'boost.errProperty': 'Choose a property to boost.',
      'boost.errMethod': 'Choose a payment method.',
      'boost.insufficient': 'Insufficient balance. Top up your wallet.',
      'boost.walletPaid': 'Payment of {amount} made from your wallet.',
      'boost.mobilePaid': 'Payment of {amount} via {method}.',
      'boost.success': 'Boost activated: {name}',
      'boost.pkg.boost7': 'Boost 7 days',
      'boost.pkg.featured30': 'Featured 30 days',
      'boost.pkg.agency': 'Agency Pack',
      'wallet.title': 'Top up your wallet',
      'wallet.sub': 'Pick an amount and a payment method.',
      'wallet.amount': 'Amount',
      'wallet.custom': 'Custom amount (FCFA)',
      'wallet.customPh': 'e.g. 30,000',
      'wallet.method': 'Payment method',
      'wallet.submit': 'Top up',
      'wallet.current': 'Current balance: {amount}',
      'wallet.newBalance': 'New balance: {amount}',
      'wallet.success': 'Wallet topped up by {amount}',
      'wallet.errAmount': 'Choose an amount.',
      'wallet.errMethod': 'Choose a payment method.',
      'pay.connectTitle': 'Connect {method}',
      'pay.connectSub': 'Enter the {method} number to link.',
      'pay.phone': 'Phone number',
      'pay.phonePh': '+225 07 00 00 00 00',
      'pay.connectConfirm': 'Connect',
      'pay.connectedToast': '{method} connected',
      'pay.disconnectedToast': '{method} disconnected',
      'pay.disconnect': 'Disconnect',
      'pay.errPhone': 'Invalid Ivorian number (10 digits).',
      'pay.connectHint': 'A confirmation code will be sent by SMS.',
      'pay.method.mtn': 'MTN MoMo',
      'pay.method.wave': 'Wave',
      'pay.method.orange': 'Orange Money',
      'card.title': 'Add a card',
      'card.sub': 'Your details are encrypted (demo).',
      'card.holder': 'Cardholder',
      'card.holderPh': 'e.g. AWA KONE',
      'card.number': 'Card number',
      'card.numberPh': '1234 5678 9012 3456',
      'card.expiry': 'Expiry',
      'card.expiryPh': 'MM/YY',
      'card.cvv': 'CVV',
      'card.cvvPh': '123',
      'card.submit': 'Save card',
      'card.saved': 'Card saved',
      'card.remove': 'Remove card',
      'card.removed': 'Card removed',
      'card.rowNote': '•••• {last4} · expires {expiry}',
      'card.errHolder': 'Cardholder name required.',
      'card.errNumber': 'Invalid card number (16 digits).',
      'card.errExpiry': 'Invalid date (MM/YY).',
      'card.errCvv': 'Invalid CVV (3 digits).',
      'comments.title': 'Comments',
      'comments.sub': 'Reviews and questions about this property.',
      'comments.placeholder': 'Add a comment…',
      'comments.post': 'Post',
      'comments.empty': 'No comments yet.',
      'comments.one': '1 comment',
      'comments.count': '{count} comments',
      'comments.posted': 'Comment posted',
      'comments.you': 'You',
      'comments.now': 'just now',
      'comments.errEmpty': 'Write a comment before posting.',
      'tenant.title': 'Add a tenant',
      'tenant.sub': 'Save a tenant and their lease details.',
      'tenant.add': 'Add a tenant',
      'tenant.name': 'Full name',
      'tenant.namePh': 'e.g. Fatou Diallo',
      'tenant.phone': 'Phone',
      'tenant.phonePh': '+225 07 00 00 00 00',
      'tenant.property': 'Assigned property / unit',
      'tenant.propertyPh': 'Choose a property',
      'tenant.start': 'Lease start date',
      'tenant.end': 'Lease end date (optional)',
      'tenant.status': 'Lease status',
      'tenant.lease.active': 'Active',
      'tenant.lease.expiring': 'Expiring Soon',
      'tenant.lease.expired': 'Expired',
      'tenant.lease.short.active': 'Active',
      'tenant.lease.short.expiring': 'Soon',
      'tenant.lease.short.expired': 'Expired',
      'tenant.lease.unknown': 'No end date',
      'tenant.lease.dates': 'Lease: {start} → {end}',
      'tenant.lease.openEnd': 'Lease: since {start}',
      'tenant.rent': 'Monthly rent (FCFA)',
      'tenant.rentPh': 'e.g. 150,000',
      'tenant.submit': 'Add tenant',
      'tenant.saved': 'Tenant added: {name}',
      'tenant.removed': 'Tenant removed',
      'tenant.remove': 'Remove',
      'tenant.listTitle': 'Tenants',
      'tenant.summary': '{count} tenants · {rent} / month',
      'tenant.summaryOne': '1 tenant · {rent} / month',
      'tenant.errName': 'Name required.',
      'tenant.errPhone': 'Invalid Ivorian number (10 digits).',
      'tenant.errProperty': 'Property required.',
      'tenant.errStart': 'Start date required.',
      'tenant.errRent': 'Rent required.',
      'tenant.none': 'No property available. Add a property first.',
      'doc.planCad': 'Cadastral plan',
      'doc.contrat': 'Standard lease agreement',
      'modal.preview': 'Preview',
      'modal.previewTitle': 'Document preview',
      'manage.stat.active': 'Active listings',
      'manage.stat.views': 'Views this week',
      'manage.stat.contacts': 'Contacts received',
      'manage.stat.visits': 'Scheduled visits',
      'manage.spark.title': 'Last 7 days views',
      'manage.row.villaMeta': '2,140 views · 36 contacts · 3 visits',
      'manage.row.newMessages': '5 new messages',
      'manage.row.lastContact': 'Last contact 12 min ago',
      'manage.open': 'Open',
      'manage.tabsLabel': 'Management sections',
      'manage.tab.properties': 'Properties & units',
      'manage.tab.ledger': 'Rent ledger',
      'manage.tab.maintenance': 'Maintenance',
      'ledger.title': 'Rent ledger',
      'ledger.sub': '12-month collection matrix · click a cell to change its status.',
      'ledger.colTenant': 'Tenant',
      'ledger.paid': 'Paid',
      'ledger.pending': 'Pending',
      'ledger.overdue': 'Overdue',
      'ledger.none': '—',
      'ledger.kpi.collected': 'Total collected',
      'ledger.kpi.due': 'Pending / Overdue',
      'ledger.kpi.rate': 'Collection rate',
      'ledger.cellLabel': '{tenant} · {month} · {status}',
      'ledger.empty': 'No active tenants',
      'ledger.emptyHint': 'Add a tenant to track their rent month by month.',
      'ledger.hint': 'Click a cell to cycle: Paid → Pending → Overdue → —',
      'ledger.swipe': '← Swipe months →',
      'ledger.receipt': 'Receipt',
      'ledger.receiptLabel': 'Open rent receipt for {tenant} — {month}',
      /* Rent receipt: printable document (PHP/MySQL API to replace localStorage later). */
      'receipt.title': 'Rent Receipt',
      'receipt.sub': 'Official payment certificate · IMMO-WORLD',
      'receipt.ref': 'Reference',
      'receipt.issueDate': 'Issue date',
      'receipt.issuer': 'Landlord / Agency',
      'receipt.agency': 'IMMO-WORLD — Real Estate Agency',
      'receipt.agencyAddress': 'Cocody, Abidjan · Côte d’Ivoire',
      'receipt.agencyContact': '+225 27 22 45 67 89 · contact@immo-world.ci',
      'receipt.tenant': 'Tenant',
      'receipt.property': 'Property / Unit',
      'receipt.commune': 'Commune / City',
      'receipt.period': 'Billing period',
      'receipt.amount': 'Amount paid',
      'receipt.method': 'Payment method',
      'receipt.method.mobile': 'Mobile Money',
      'receipt.method.wallet': 'Wallet',
      'receipt.method.cash': 'Cash',
      'receipt.stamp': 'Paid in Full',
      'receipt.print': 'Print / Save PDF',
      'receipt.copy': 'Copy Receipt Summary',
      'receipt.copied': 'Receipt summary copied to clipboard',
      'receipt.phone': 'Phone',
      'receipt.footer': 'Electronically generated by IMMO-WORLD. Valid proof of payment.',
      /* Expenses & net yield */
      'manage.tab.expenses': 'Expenses',
      'manage.tab.kyc': 'KYC Admin',
      'kycAdmin.demoBadge': 'Demo',
      'kycAdmin.banner': "Admin Demo Mode — Frontend prototype only. In production, this panel is strictly restricted to authenticated administrators (role = 'admin').",
      'kycAdmin.title': 'KYC Verifications',
      'kycAdmin.summary': '{total} submission(s) · {pending} pending review',
      'kycAdmin.kpi.total': 'Total Submissions',
      'kycAdmin.kpi.pending': 'Pending Review',
      'kycAdmin.kpi.verified': 'Verified',
      'kycAdmin.kpi.rejected': 'Rejected',
      'kycAdmin.filter.all': 'All',
      'kycAdmin.filter.pending': 'Pending',
      'kycAdmin.filter.verified': 'Verified',
      'kycAdmin.filter.rejected': 'Rejected',
      'kycAdmin.empty': 'No submissions',
      'kycAdmin.emptyHint': 'New sign-up verification requests will appear here.',
      'kycAdmin.review': 'Review',
      'kycAdmin.status.pending': 'Pending',
      'kycAdmin.status.verified': 'Verified',
      'kycAdmin.status.rejected': 'Rejected',
      'kycAdmin.role.bailleur': 'Landlord',
      'kycAdmin.role.agence': 'Agency',
      'kycAdmin.role.locataire': 'Tenant',
      'kycAdmin.doc.selfie': 'Profile Photo / Selfie',
      'kycAdmin.doc.document': 'Identity Document',
      'kycAdmin.doc.noPreview': 'No preview available',
      'kycAdmin.modal.title': 'KYC Review',
      'kycAdmin.modal.sub': 'Review the applicant information and documents.',
      'kycAdmin.field.name': 'Name',
      'kycAdmin.field.role': 'Role',
      'kycAdmin.field.phone': 'Phone',
      'kycAdmin.field.idType': 'ID type',
      'kycAdmin.field.idNumber': 'ID number',
      'kycAdmin.field.commune': 'Commune / Neighbourhood',
      'kycAdmin.field.submitted': 'Submitted',
      'kycAdmin.idType.cni': 'National ID',
      'kycAdmin.idType.passport': 'Passport',
      'kycAdmin.idType.residence': 'Residence card',
      'kycAdmin.approve': 'Approve',
      'kycAdmin.reject': 'Reject',
      'kycAdmin.rejectReason': 'Rejection reason',
      'kycAdmin.rejectReasonPh': 'Choose or type a reason',
      'kycAdmin.reason.blurry': 'Blurry / unreadable document',
      'kycAdmin.reason.expired': 'Expired ID',
      'kycAdmin.reason.mismatch': 'Name / information mismatch',
      'kycAdmin.reason.missing': 'Missing document',
      'kycAdmin.reason.other': 'Other (specify)',
      'kycAdmin.reason.customPh': 'Specify the reason...',
      'kycAdmin.toast.approved': 'KYC approved for {name}.',
      'kycAdmin.toast.rejected': 'KYC rejected for {name}.',
      'kycAdmin.toast.needReason': 'Please provide a rejection reason.',
      'kycAdmin.reviewedAt': 'Reviewed at',
      'kycAdmin.rejectionReason': 'Rejection reason',
      'exp.title': 'Expenses & net yield',
      'exp.add': 'Add Expense',
      'exp.swipeHint': '← Scroll expenses →',
      'exp.empty': 'No expenses recorded',
      'exp.emptyHint': 'Add an expense to calculate your net cash flow.',
      'exp.summary': '{count} expenses · {total} total',
      'exp.summaryOne': '1 expense · {total} total',
      'exp.kpi.collected': 'Collected Rent',
      'exp.kpi.expenses': 'Total Expenses',
      'exp.kpi.net': 'Net Cash Flow',
      'exp.form.property': 'Property / unit',
      'exp.form.propertyPh': 'Choose a property',
      'exp.form.category': 'Category',
      'exp.form.amount': 'Amount (FCFA)',
      'exp.form.amountPh': 'e.g. 85,000',
      'exp.form.date': 'Date',
      'exp.form.desc': 'Description',
      'exp.form.descPh': 'e.g. October CIE electricity bill',
      'exp.form.submit': 'Save Expense',
      'exp.cat.maintenance': 'Maintenance & Repairs',
      'exp.cat.utilities': 'Utilities (CIE/SODECI)',
      'exp.cat.security': 'Security & Cleaning',
      'exp.cat.tax': 'Property Tax',
      'exp.cat.other': 'Other',
      'exp.col.date': 'Date',
      'exp.col.property': 'Property',
      'exp.col.category': 'Category',
      'exp.col.description': 'Description',
      'exp.col.amount': 'Amount',
      'exp.col.action': 'Action',
      'exp.delete': 'Delete',
      'exp.saved': 'Expense saved',
      'exp.deleted': 'Expense deleted',
      'exp.err.property': 'Choose a property.',
      'exp.err.amount': 'Amount required.',
      'exp.err.date': 'Date required.',
      'month.0': 'Jan', 'month.1': 'Feb', 'month.2': 'Mar', 'month.3': 'Apr',
      'month.4': 'May', 'month.5': 'Jun', 'month.6': 'Jul', 'month.7': 'Aug',
      'month.8': 'Sep', 'month.9': 'Oct', 'month.10': 'Nov', 'month.11': 'Dec',
      'maint.title': 'Maintenance',
      'maint.sub': 'Track service requests across your units.',
      'maint.add': 'New ticket',
      'maint.summary': '{count} tickets · {urgent} urgent',
      'maint.summaryOne': '1 ticket · {urgent} urgent',
      'maint.priority.urgent': 'Urgent',
      'maint.priority.normal': 'Normal',
      'maint.priority.low': 'Low',
      'maint.status.open': 'Open',
      'maint.status.progress': 'In Progress',
      'maint.status.resolved': 'Resolved',
      'maint.empty': 'No maintenance tickets',
      'maint.emptyHint': 'Create a ticket to report an issue in a unit.',
      'maint.form.title': 'New ticket',
      'maint.form.sub': 'Describe the issue and the unit involved.',
      'maint.form.issue': 'Issue',
      'maint.form.issuePh': 'e.g. Air conditioning down',
      'maint.form.property': 'Property / unit',
      'maint.form.propertyPh': 'Choose a property',
      'maint.form.priority': 'Priority',
      'maint.form.date': 'Reported date',
      'maint.form.desc': 'Description (optional)',
      'maint.form.descPh': 'Details, access, on-site contact…',
      'maint.form.submit': 'Create ticket',
      'maint.saved': 'Ticket created: {issue}',
      'maint.errIssue': 'Describe the issue.',
      'maint.errProperty': 'Choose a property.',
      'maint.errDate': 'Date required.',
      'footer.contactTitle': 'Contact',
      'footer.contactSub': 'Our team replies 7 days a week from Abidjan.',
      'footer.hq': 'Head office',
      'footer.hqValue': "Cocody Riviera, Abidjan — Côte d'Ivoire",
      'footer.phone': 'Support',
      'footer.email': 'Email',
      'footer.hours': 'Opening hours',
      'footer.hoursValue': 'Mon–Sun · 8 AM – 8 PM',
      'footer.form.title': 'Quick inquiry',
      'footer.form.name': 'Full name',
      'footer.form.namePh': 'e.g. Awa Kone',
      'footer.form.phone': 'Phone',
      'footer.form.message': 'Your message',
      'footer.form.messagePh': 'How can we help you?',
      'footer.form.submit': 'Send inquiry',
      'footer.sent': 'Inquiry sent. We will get back to you shortly.',
      'footer.errMessage': 'Write your message.',
      'footer.termsTitle': 'Terms of Service',
      'footer.termsSub': "Real estate SaaS service agreement · Côte d'Ivoire",
      'footer.privacyTitle': 'Privacy',
      'footer.privacySub': 'Data protection & ARTCI compliance',
      'footer.legalUpdated': 'Last updated: January 2026',
      'footer.close': 'Close',
      'cta.boost7': '7-day Boost',
      'cta.featured30': '30-day Featured',
      'cta.agency': 'Agency Pack',
      'cta.recharge': 'Recharge wallet',
      'cta.connectMtn': 'Connect MTN MoMo',
      'cta.connectWave': 'Connect Wave',
      'cta.addCard': 'Add a card',
      'toast.demo': '“{name}”: demo flow',
      'footer.listings': 'Listings',
      'footer.terms': 'Terms',
      'footer.privacy': 'Privacy',
      'footer.contact': 'Contact',
      'toast.propertyAdded': 'Property “{name}” added'
    },

    wo: {
      'brand.tagline': "Kër yi · Côte d'Ivoire",
      'nav.addProperty': 'Kër',
      'nav.addTenant': 'Lokatër',
      'hero.eyebrow': "Platform bu kër yi — Côte d'Ivoire",
      'hero.title': 'Fekke sa kër bu bees <span class="text-gradient">ci kóllëre</span>.',
      'hero.sub': "Villa, apartemaa ak biro yu ñu xàmmee ci Abidjan ak réew mépp. Jokkoo ak jëfandikukat yi ci benn càkk, tey ci FCFA.",
      'hero.stat1': 'xibaar yu wóor',
      'hero.stat2': 'dëkk yu ñu xàmmee',
      'hero.stat3': 'bëgg-bëgg yi',
      'search.pays': 'Réew',
      'search.ville': 'Dëkk',
      'search.commune': 'Komin',
      'search.quartier': 'Goox',
      'search.prix': 'Njëg bu ëpp',
      'search.allCities': 'Dëkk yépp',
      'search.allCommunes': 'Komin yépp',
      'search.quartierPlaceholder': 'Ex: Riviera Golf',
      'search.prixPlaceholder': 'Ex: 500 000',
      'search.submit': 'Seet',
      'search.reset': 'Dindi lépp',
      'trust.1.title': 'Xibaar yu wóor',
      'trust.1.text': 'Dokimaa yu ñu xàmmee',
      'trust.2.title': 'Pey Mobile Money',
      'trust.2.text': 'Orange, MTN, Wave ak kaart',
      'trust.3.title': 'Jàppale 7j/7',
      'trust.3.text': 'Ekip bi ci Abidjan',
      'catalog.title': 'Kër yi am',
      'catalog.found': "kër yu ñu fekke · Côte d'Ivoire",
      'catalog.showingPre': '',
      'catalog.showingPost': 'kër yu ñu fekke',
      'card.details': 'Xool lépp',
      'pd.gallery': 'Galeri',
      'pd.features': 'Melokaan',
      'pd.surface': 'Yaatuwaay',
      'pd.bedrooms': 'Néeg yu nelaw',
      'pd.rooms': 'Néeg',
      'pd.bathrooms': 'Néeg yu sangu',
      'pd.description': 'Faramfacce',
      'pd.amenities': 'Jumtukaay',
      'pd.location': 'Bérab',
      'pd.nearby': 'Ci wet',
      'pd.openMaps': 'Ubbi ci Google Maps',
      'pd.agent': 'Jëfandikukat kër',
      'pd.whatsapp': 'WhatsApp',
      'pd.schedule': 'Tànn benn seet',
      'pd.date': 'Bés bi nga bëgg',
      'pd.slot': 'Waxtu',
      'pd.slotMorning': 'Subaa (9h – 12h)',
      'pd.slotAfternoon': 'Bëccëg (12h – 17h)',
      'pd.slotEvening': 'Ngoon (17h – 19h)',
      'pd.visitorName': 'Tur bu ñu seet',
      'pd.phone': 'Telefon',
      'pd.confirmVisit': 'Dëggal seet bi',
      'pd.verified': 'Xibaar bu wóor',
      'pd.perMonth': '/weer',
      'pd.visitSaved': 'Seet bi ñu tànn ! Ñu nañu la jokkoo.',
      'pd.errName': 'Bindal sa tur.',
      'pd.errDate': 'Tànnal benn bés.',
      'pd.amenity.security': 'Kaaraange 24/7',
      'pd.amenity.generator': 'Groupe électrogène',
      'pd.amenity.pool': 'Pisin',
      'pd.amenity.parking': 'Parking',
      'pd.amenity.fiber': 'Internet fibre',
      'pd.amenity.ac': 'Klimatisasioŋ',
      'filter.all': 'Lépp',
      'filter.sale': 'Ci jaay',
      'filter.rent': 'Ci lontóo',
      'empty.title': 'Amul kër bu mengoo ak sa seet',
      'empty.text': 'Jëfandikoo beneen komin, beneen goox walla njëg bu ëpp.',
      'empty.reset': 'Dindi lépp',
      'property.1.title': 'Villa bu bees bu 5 pièces',
      'property.1.desc': 'Villa bu bees ak piscine, garage ñaari ak jardin bu ñu teg, ci kaw lekool yu mag yi ci Riviera.',
      'property.2.title': 'Apartemaa bu rafet bu 3 pièces',
      'property.2.desc': 'Apartemaa bu leeraay ci étage bu 4e ak balcon, kusina bu ñu defar ak parking bu wóor ci Zone 4.',
      'property.3.title': 'Studio bu ñu defar bu warm',
      'property.3.desc': 'Studio bu ñu defar lépp, bu baax ci nit bu ndaw bu liggéey, 5 simili ci Plateau ak transport.',
      'property.4.title': 'Duplex ak piscine',
      'property.4.desc': 'Duplex bu rafet ak piscine bopp, terrasse panoramique ak finition yu rafet ci Bingerville.',
      'property.5.title': 'Kër bu njaboot bu 4 pièces',
      'property.5.desc': 'Kër bu njaboot ci suuf bu am titre, ak cour bu yaatu, garage ak goox bu jàm ci Niangon Sud.',
      'property.6.title': 'Biro open-space bu ñu defar',
      'property.6.desc': 'Biro open-space bu am clim, 2 salle réunion ak fibre, ci digg Cité Administrative.',
      'property.7.title': 'Apartemaa bu bees ci résidence bu weex',
      'property.7.desc': 'Apartemaa bu leeraay bu 3 pièces ci résidence bu wóor bu weex ci Riviera Palmeraie : balcon, kusina bu ñu defar ak parking bopp.',
      'property.8.title': 'Duplex bu bees bu architecte',
      'property.8.desc': 'Duplex bu architecte ak néeg yu yaatu ci Zone 4 : sala bu ñaari, terrasse, kusina bu ñu defar ak ñaari parking yu wóor.',
      'property.9.title': 'Duplex bu njaboot bu exécutif',
      'property.9.desc': 'Duplex bu njaboot bu yaatu ci Bingerville : sala bu mag, ñetti néeg yu nelaw, cour bopp ak garage, ci goox bu jàm.',
      'property.10.title': 'Villa bu luxe bu leeraay ak terrasse',
      'property.10.desc': 'Villa bu mag ci goox des Ambassades : sala yu yaatu, néeg bu nelaw bu mag, terrasse bu leeraay, piscine ak garage ñaari.',
      'property.11.title': 'Villa bu bees bu am étage',
      'property.11.desc': 'Villa bu bees bu am étage ci digg Assinie ak Grand-Bassam : sala bu ubbeeku ci terrasse, ñeenti néeg yu nelaw ak lott ci lagune.',
      'card.sale': 'Ci jaay',
      'card.rent': 'Ci lontóo',
      'card.like': 'Bëgg naa',
      'card.comment': 'Wax',
      'card.files': 'Fichier',
      'card.call': 'Woo',
      'card.lot': 'Lot',
      'card.ilot': 'Îlot',
      'tab.inscription': 'Sos kont',
      'tab.boutique': 'Butik',
      'tab.paiement': 'Pey',
      'tab.tableaux': 'Tablo',
      'tab.gestion': 'Saytu',
      'tab.messagerie': 'Bataaxal',
      'reg.eyebrow': 'Sa barab',
      'reg.title': 'Sos kont',
      'reg.sub': "Duggal ci kër yi ci Côte d'Ivoire ci 2 simili.",
      'reg.modeRegister': 'Sos kont',
      'reg.modeLogin': 'Duggal',
      'reg.roleLabel': 'Maa ngi sos kont ni',
      'reg.roleBailleur': 'Bailleur',
      'reg.roleBailleurSub': 'Boroom kër',
      'reg.roleAgence': 'Agence',
      'reg.roleAgenceSub': 'Peykat',
      'reg.roleLocataire': 'Locataire',
      'reg.roleLocataireSub': 'Wutkat kër',
      'reg.hint.bailleur': 'Sos sa kër yi te topp sa loyer ci yoon wu yomb.',
      'reg.hint.agence': 'Say kër, say jëfandikukat ak say annonce ci benn barab.',
      'reg.hint.locataire': 'Jot alert bu kër bi mengoo ak sa njëg.',
      'reg.fullName': 'Tur bu mat',
      'reg.fullNamePh': 'Ex : Awa Koné',
      'reg.phone': 'Telefon',
      'reg.phonePh': '07 08 45 12 90',
      'reg.cni': 'Nimero CNI / Passeport',
      'reg.cniPh': 'CI00123456789',
      'reg.commune': 'Komin',
      'reg.communePh': 'Tann benn komin',
      'reg.quartier': 'Kartye',
      'reg.quartierPh': 'Ex : Riviera Golf',
      'reg.lot': 'Nimero lot',
      'reg.lotPh': 'Ex : 142',
      'reg.ilot': 'Nimero ilot',
      'reg.ilotPh': 'Ex : 27',
      'reg.password': 'Baatu ngën',
      'reg.passwordPh': '8 araf yu néew',
      'reg.showPassword': 'Wone baatu ngën',
      'reg.hidePassword': 'Nëbb baatu ngën',
      'reg.photo': 'Nataal',
      'reg.photoHint': 'JPG walla PNG · 2 Mo max',
      'reg.doc': 'Kaart',
      'reg.docHint': 'CNI walla passeport · JPG, PNG walla PDF',
      'reg.choose': 'Tann',
      'reg.remove': 'Dindi',
      'reg.image': 'Nataal',
      'reg.pdf': 'PDF',
      'reg.consent': 'Nangu naa ay sàrt ak politig bu nëbb.',
      'reg.submit': 'Sos sama kont',
      'reg.login': 'Duggal',
      'reg.hint': 'Benn nimero telefon (+225) rekk la ngir sos kont. Amul fay.',
      'reg.errRequired': 'Dara war na fi.',
      'reg.errPhone': 'Nimero bi baaxul (10 araf).',
      'reg.errPassword': '8 araf yu néew.',
      'reg.errConsent': 'Nangu ay sàrt.',
      'reg.uploadType': 'Fichier bi ñu koy nanguwul.',
      'reg.uploadSize': 'Fichier bi rëy na (2 Mo max).',
      'reg.uploadPhotoDone': 'Nataal bi ñu koy def.',
      'reg.uploadDocDone': 'Kaart bi ñu koy def.',
      'reg.uploadRemoved': 'Fichier bi ñu dindi ko.',
      'reg.success': 'Kont {role} sos na.',
      'reg.loginSuccess': 'Duggal na. Dalal ak jàmm !',
      'modal.cancel': 'Bàyyi',
      'modal.send': 'Yónnee',
      'modal.close': 'Tëj',
      'modal.messageTitle': 'Yónnee bataaxal',
      'modal.recipient': 'Jëfandikukat',
      'modal.messageLabel': 'Sa bataaxal',
      'modal.voiceTitle': 'Wax ci dégg',
      'modal.voiceIdle': 'Bësal ngir tëj',
      'modal.recording': 'Tëj na…',
      'modal.voiceHint': 'Wax sa njëg, bis bi nga bëgg visit ak sa laaj. (Démo : tëj bu ñu def.)',
      'modal.voiceSend': 'Yónnee dégg bi',
      'modal.filesTitle': 'Dokimaa yu kër bi',
      'modal.filesVerified': 'Dosiyé bu wóor',
      'modal.verified': 'Wóor na',
      'modal.download': 'Télécharger',
      'modal.docsHint': 'Dokimaa yi ñu xàmmee balaa annonce bi.',
      'modal.callTitle': 'Jokkoo ak jëfandikukat bi',
      'modal.callAudio': 'Woo dégg',
      'modal.callVideo': 'Woo video',
      'modal.callCopy': 'Kopye nimero bi',
      'modal.callHint': 'Nimero bu wóor — tontu ci 2 waxtu. Woo video ci WhatsApp.',
      'modal.verifiedAgent': 'Jëfandikukat bu wóor',
      'doc.tf': 'Titre Foncier',
      'doc.av': 'Attestation Villageoise',
      'doc.plan': 'Plan de situation',
      'doc.acd': 'Attestation de Cession',
      'msg.you': 'Yaw',
      'msg.voice': 'Dégg',
      'msg.text': 'Bataaxal',
      'msg.template': 'Salaam {agent}, bëgg naa « {title} » (Lot {lot}, Îlot {ilot}). Jokkool ma ngir visit.',
      'toast.sent': 'Bataaxal bi yónnee nañu ko {agent}',
      'toast.vocalSent': 'Dégg bi yónnee nañu ko {agent}',
      'toast.reset': 'Filtar yi ñu dindi',
      'toast.search': '{count} kër yu ñu fekke',
      'toast.download': 'Wàññi « {name} »',
      'toast.copied': 'Nimero bi kopye nañu ko',
      'toast.call': 'Woo {agent}…',
      'toast.chatOpen': 'Wax ak {agent} ubbe na',
      'toast.lang': 'Làkk : {lang}'
    },

    ar: {
      'brand.tagline': 'عقارات · كوت ديفوار',
      'nav.addProperty': 'عقار',
      'nav.addTenant': 'مستأجر',
      'hero.eyebrow': 'منصة عقارية — كوت ديفوار',
      'hero.title': 'اعثر على <span class="text-gradient">منزلك القادم</span> في كوت ديفوار بكل ثقة.',
      'hero.sub': 'فيلات وشقق ومكاتب موثّقة في أبيدجان وجميع أنحاء البلاد. تواصل مع الوكلاء بنقرة واحدة وادفع بالفرنك الإفريقي، دون وسطاء غير ضروريين.',
      'hero.stat1': 'إعلانات موثّقة',
      'hero.stat2': 'مدن مغطاة',
      'hero.stat3': 'رضا العملاء',
      'search.pays': 'البلد',
      'search.ville': 'المدينة',
      'search.commune': 'البلدية',
      'search.quartier': 'الحي',
      'search.prix': 'السعر الأقصى',
      'search.allCities': 'كل المدن',
      'search.allCommunes': 'كل البلديات',
      'search.quartierPlaceholder': 'مثال: ريفييرا غولف',
      'search.prixPlaceholder': 'مثال: 500 000',
      'search.submit': 'بحث',
      'search.reset': 'إعادة تعيين',
      'trust.1.title': 'إعلانات موثّقة',
      'trust.1.text': 'مستندات يفحصها وكلاؤنا',
      'trust.2.title': 'الدفع عبر الهاتف المحمول',
      'trust.2.text': 'Orange وMTN وWave والبطاقة البنكية',
      'trust.3.title': 'دعم 7 أيام في الأسبوع',
      'trust.3.text': 'فريق مقره أبيدجان',
      'catalog.title': 'عقارات متاحة',
      'catalog.found': 'عقارات موجودة · كوت ديفوار',
      'catalog.showingPre': '',
      'catalog.showingPost': 'عقارات',
      'card.details': 'عرض التفاصيل',
      'pd.gallery': 'الصور',
      'pd.features': 'المواصفات',
      'pd.surface': 'المساحة',
      'pd.bedrooms': 'غرف النوم',
      'pd.rooms': 'الغرف',
      'pd.bathrooms': 'الحمّامات',
      'pd.description': 'الوصف',
      'pd.amenities': 'المرافق',
      'pd.location': 'الموقع',
      'pd.nearby': 'بالقرب',
      'pd.openMaps': 'افتح في خرائط Google',
      'pd.agent': 'وكيل عقاري',
      'pd.whatsapp': 'واتساب',
      'pd.schedule': 'حدّد موعد زيارة',
      'pd.date': 'التاريخ المفضل',
      'pd.slot': 'الفترة',
      'pd.slotMorning': 'صباحًا (9 – 12)',
      'pd.slotAfternoon': 'بعد الظهر (12 – 17)',
      'pd.slotEvening': 'مساءً (17 – 19)',
      'pd.visitorName': 'اسم الزائر',
      'pd.phone': 'الهاتف',
      'pd.confirmVisit': 'تأكيد الزيارة',
      'pd.verified': 'إعلان موثّق',
      'pd.perMonth': '/شهر',
      'pd.visitSaved': 'تم تحديد الزيارة! سنتواصل معك قريبًا.',
      'pd.errName': 'أدخل اسمك الكامل.',
      'pd.errDate': 'اختر تاريخًا.',
      'pd.amenity.security': 'أمن 24/7',
      'pd.amenity.generator': 'مولّد احتياطي',
      'pd.amenity.pool': 'مسبح',
      'pd.amenity.parking': 'موقف سيارات',
      'pd.amenity.fiber': 'إنترنت فايبر',
      'pd.amenity.ac': 'تكييف',
      'filter.all': 'الكل',
      'filter.sale': 'للبيع',
      'filter.rent': 'للإيجار',
      'empty.title': 'لا يوجد عقار يطابق بحثك',
      'empty.text': 'جرّب بلدية أخرى أو حيًا أوسع أو ميزانية أعلى.',
      'empty.reset': 'إعادة تعيين الفلاتر',
      'property.1.title': 'فيلا عصرية من 5 غرف',
      'property.1.desc': 'فيلا عصرية مع مسبح ومرآب مزدوج وحديقة منسقة، بالقرب من المدارس الدولية في ريفييرا.',
      'property.2.title': 'شقة راقية من 3 غرف',
      'property.2.desc': 'شقة مشرقة في الطابق الرابع مع شرفة ومطبخ مجهز وموقف سيارات آمن في Zone 4.',
      'property.3.title': 'استوديو مفروش مريح',
      'property.3.desc': 'استوديو مفروش بالكامل، مثالي للموظف الشاب، على بعد 5 دقائق من Plateau والنقل العام.',
      'property.4.title': 'دوبلكس مع مسبح',
      'property.4.desc': 'دوبلكس فاخر مع مسبح خاص وشرفة بانورامية وتشطيبات راقية في Bingerville.',
      'property.5.title': 'منزل عائلي من 4 غرف',
      'property.5.desc': 'منزل عائلي على أرض موثقة مع فناء واسع ومرآب وحي هادئ في Niangon Sud.',
      'property.6.title': 'مكتب مجهز مفتوح',
      'property.6.desc': 'طابق مكاتب مفتوح مكيف، غرفتا اجتماعات وإنترنت ألياف بصرية، في قلب Cité Administrative.',
      'property.7.title': 'شقة عصرية في إقامة بيضاء',
      'property.7.desc': 'شقة مشرقة من 3 غرف في إقامة بيضاء آمنة في Riviera Palmeraie، مع شرفة ومطبخ مجهز وموقف خاص.',
      'property.8.title': 'دوبلكس معماري عصري',
      'property.8.desc': 'دوبلكس بتصميم معماري ومساحات واسعة في Zone 4: صالة مزدوجة وشرفة ومطبخ مجهز وموقفان آمنان.',
      'property.9.title': 'دوبلكس عائلي راقٍ',
      'property.9.desc': 'دوبلكس عائلي واسع في Bingerville مع صالة كبيرة وثلاث غرف نوم وفناء خاص ومرآب، في حي هادئ وأخضر.',
      'property.10.title': 'فيلا فاخرة مضاءة مع شرفة',
      'property.10.desc': 'فيلا استثنائية في قلب حي Ambassades: قاعات استقبال واسعة وجناح رئيسي وشرفة مضاءة ومسبح ومرآب مزدوج.',
      'property.11.title': 'فيلا عصرية بطابقين',
      'property.11.desc': 'فيلا عصرية بطابقين بين Assinie وGrand-Bassam، مع صالة مفتوحة على الشرفة وأربع غرف نوم وإطلالة مباشرة على البحيرة.',
      'card.sale': 'للبيع',
      'card.rent': 'للإيجار',
      'card.like': 'أعجبني',
      'card.comment': 'تعليق صوتي',
      'card.files': 'الملف',
      'card.call': 'اتصال',
      'card.lot': 'القطعة',
      'card.ilot': 'المربع',
      'tab.inscription': 'التسجيل',
      'tab.boutique': 'المتجر',
      'tab.paiement': 'الدفع',
      'tab.tableaux': 'لوحات التحكم',
      'tab.gestion': 'الإدارة',
      'tab.messagerie': 'الرسائل',
      'reg.eyebrow': 'المساحة الشخصية',
      'reg.title': 'التسجيل',
      'reg.sub': 'انضم إلى مجتمع العقارات الإيفواري في دقيقتين.',
      'reg.modeRegister': 'إنشاء حساب',
      'reg.modeLogin': 'تسجيل الدخول',
      'reg.roleLabel': 'أسجل بصفة',
      'reg.roleBailleur': 'مالك',
      'reg.roleBailleurSub': 'صاحب عقار',
      'reg.roleAgence': 'وكالة',
      'reg.roleAgenceSub': 'مهني',
      'reg.roleLocataire': 'مستأجر',
      'reg.roleLocataireSub': 'باحث عن سكن',
      'reg.hint.bailleur': 'انشر عقاراتك وتابع إيجاراتك بسهولة.',
      'reg.hint.agence': 'أدر محفظتك ووكلاءك وإعلاناتك في مكان واحد.',
      'reg.hint.locataire': 'تلقَّ تنبيهات عند توفر عقار يناسب ميزانيتك.',
      'reg.fullName': 'الاسم الكامل',
      'reg.fullNamePh': 'مثال: عوا كوني',
      'reg.phone': 'رقم الهاتف',
      'reg.phonePh': '07 08 45 12 90',
      'reg.cni': 'رقم البطاقة / جواز السفر',
      'reg.cniPh': 'CI00123456789',
      'reg.commune': 'البلدية',
      'reg.communePh': 'اختر بلدية',
      'reg.quartier': 'الحي',
      'reg.quartierPh': 'مثال: ريفييرا غولف',
      'reg.lot': 'رقم القطعة',
      'reg.lotPh': 'مثال: 142',
      'reg.ilot': 'رقم المربع',
      'reg.ilotPh': 'مثال: 27',
      'reg.password': 'كلمة المرور',
      'reg.passwordPh': '8 أحرف على الأقل',
      'reg.showPassword': 'إظهار كلمة المرور',
      'reg.hidePassword': 'إخفاء كلمة المرور',
      'reg.photo': 'الصورة الشخصية',
      'reg.photoHint': 'JPG أو PNG · 2 م.ب كحد أقصى',
      'reg.doc': 'وثيقة الهوية',
      'reg.docHint': 'بطاقة أو جواز سفر · JPG أو PNG أو PDF',
      'reg.choose': 'اختيار',
      'reg.remove': 'إزالة',
      'reg.image': 'صورة',
      'reg.pdf': 'PDF',
      'reg.consent': 'أوافق على شروط الاستخدام وسياسة الخصوصية.',
      'reg.submit': 'إنشاء حسابي',
      'reg.login': 'تسجيل الدخول',
      'reg.hint': 'رقم هاتف إيفواري (+225) يكفي لإنشاء حساب. دون رسوم تسجيل.',
      'reg.errRequired': 'حقل مطلوب.',
      'reg.errPhone': 'رقم إيفواري غير صالح (10 أرقام).',
      'reg.errPassword': '8 أحرف على الأقل.',
      'reg.errConsent': 'يرجى قبول الشروط.',
      'reg.uploadType': 'صيغة الملف غير مدعومة.',
      'reg.uploadSize': 'الملف كبير جدًا (2 م.ب كحد أقصى).',
      'reg.uploadPhotoDone': 'تمت إضافة الصورة.',
      'reg.uploadDocDone': 'تمت إضافة الوثيقة.',
      'reg.uploadRemoved': 'تمت إزالة الملف.',
      'reg.success': 'تم إنشاء حساب {role} بنجاح.',
      'reg.loginSuccess': 'تم تسجيل الدخول. مرحبًا!',
      'modal.cancel': 'إلغاء',
      'modal.send': 'إرسال',
      'modal.close': 'إغلاق',
      'modal.messageTitle': 'إرسال رسالة',
      'modal.recipient': 'المستلم',
      'modal.messageLabel': 'رسالتك',
      'modal.voiceTitle': 'تعليق صوتي',
      'modal.voiceIdle': 'اضغط للتسجيل',
      'modal.recording': 'جارٍ التسجيل…',
      'modal.voiceHint': 'صِف ميزانيتك وتاريخ الزيارة المفضل وأسئلتك. (عرض تجريبي: تسجيل محاكى.)',
      'modal.voiceSend': 'إرسال الملاحظة الصوتية',
      'modal.filesTitle': 'مستندات العقار',
      'modal.filesVerified': 'ملف موثّق',
      'modal.verified': 'موثّق',
      'modal.download': 'تحميل',
      'modal.docsHint': 'مستندات فحصها وكلاؤنا قبل نشر الإعلان.',
      'modal.callTitle': 'الاتصال بالوكيل',
      'modal.callAudio': 'مكالمة صوتية',
      'modal.callVideo': 'مكالمة فيديو',
      'modal.callCopy': 'نسخ الرقم',
      'modal.callHint': 'رقم مباشر موثّق — الرد خلال ساعتين. تُفتح مكالمة الفيديو عبر واتساب.',
      'modal.verifiedAgent': 'وكيل موثّق',
      'doc.tf': 'سند الملكية',
      'doc.av': 'شهادة قروية',
      'doc.plan': 'مخطط الموقع',
      'doc.acd': 'شهادة التنازل',
      'msg.you': 'أنت',
      'msg.voice': 'ملاحظة صوتية',
      'msg.text': 'رسالة',
      'msg.template': 'مرحبًا {agent}، أنا مهتم بـ « {title} » (القطعة {lot}، المربع {ilot}). يُرجى التواصل معي لترتيب زيارة.',
      'toast.sent': 'تم إرسال الرسالة إلى {agent}',
      'toast.vocalSent': 'تم إرسال الملاحظة الصوتية إلى {agent}',
      'toast.reset': 'تمت إعادة تعيين الفلاتر',
      'toast.search': '{count} عقار موجود',
      'toast.download': 'جارٍ تحميل « {name} »',
      'toast.copied': 'تم نسخ الرقم',
      'toast.call': 'جارٍ الاتصال بـ {agent}…',
      'toast.chatOpen': 'تم فتح المحادثة مع {agent}',
      'toast.lang': 'اللغة: {lang}'
    }
  };

  var currentLang = 'fr';
  // Language toggle
  var langToggle = null;

  var langSelect = $('#langSelect');

  function t(key, vars) {
    var dictionary = I18N[currentLang] || I18N.en || I18N.fr;
    var value = dictionary[key];
    if (value === undefined) { value = I18N.fr[key]; }
    if (value === undefined) { return key; }
    if (vars) {
      Object.keys(vars).forEach(function (name) {
        value = value.split('{' + name + '}').join(String(vars[name]));
      });
    }
    return value;
  }

  /* ============================================================
     2. COMMUNES DYNAMIQUES
     ============================================================ */
  var CITY_COMMUNES = {
    'Abidjan': ['Cocody', 'Yopougon', 'Marcory', 'Plateau', 'Koumassi', 'Treichville', 'Riviera', 'Abobo', 'Adjamé', 'Port-Bouët', 'Bingerville', 'Songon'],
    'Grand-Bassam': ['Quartier France', 'Quartier Colonial', 'Mockeyville', 'Vitré', 'Modeste'],
    'Bouaké': ['Air France', 'Belleville', 'Koko', 'Dar-Es-Salam', "N'Gattakro"],
    'Yamoussoukro': ['Habitat', 'Kokrenou', 'Millionnaire', 'N\'Zuessy'],
    'San-Pédro': ['Cité', 'Séwéké', 'Bardot', 'Balmer'],
    'Assinie': ['Assinie-Mafia', 'Assouindé', 'Etueboué']
  };

  /* ============================================================
     3. TOAST
     ============================================================ */
  var toastEl = $('#toast');
  var toastTimer = null;

  function toast(message) {
    if (!toastEl) { return; }
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 2800);
  }

  /* ============================================================
     4. THÈME
     ============================================================ */
  var themeBtn = $('#themeToggle');

  function paintTheme() {
    if (!themeBtn) { return; }
    var isLight = root.dataset.theme === 'light';
    themeBtn.innerHTML = isLight
      ? '<i class="fa-solid fa-sun" aria-hidden="true"></i>'
      : '<i class="fa-solid fa-moon" aria-hidden="true"></i>';
    themeBtn.setAttribute('aria-label', isLight ? 'Activer le thème sombre' : 'Activer le thème clair');
    themeBtn.title = isLight ? 'Thème sombre' : 'Thème clair';

    var meta = $('meta[name="theme-color"]');
    if (meta) { meta.setAttribute('content', isLight ? '#F4F6FB' : '#0F172A'); }
  }

  paintTheme();

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.dataset.theme === 'light' ? 'dark' : 'light';
      root.dataset.theme = next;
      store.set('immo-theme', next);
      paintTheme();
      toast(next === 'light' ? 'Thème clair activé' : 'Thème sombre activé');
    });
  }

  /* ============================================================
     5. MODALE GÉNÉRIQUE
     ============================================================ */
  var modal = $('#modal');
  var modalTitle = $('#modalTitle');
  var modalSub = $('#modalSub');
  var modalBody = $('#modalBody');
  var viewSheet = $('#viewSheet');

  function syncScrollLock() {
    var locked = (modal && !modal.hidden) || (viewSheet && !viewSheet.hidden);
    document.body.classList.toggle('no-scroll', locked);
  }

  function openModal(title, subtitle, html, opts) {
    if (!modal) { return; }
    var card = $('.modal-card', modal);
    if (card) { card.classList.toggle('is-wide', !!(opts && opts.wide)); }
    modalTitle.textContent = title;
    if (subtitle) {
      modalSub.textContent = subtitle;
      modalSub.hidden = false;
    } else {
      modalSub.textContent = '';
      modalSub.hidden = true;
    }
    modalBody.innerHTML = html;
    modal.hidden = false;
    syncScrollLock();
  }

  function closeModal() {
    if (!modal || modal.hidden) { return; }
    modal.hidden = true;
    modalBody.innerHTML = '';
    currentReceipt = null;
    currentTxnReceiptId = null;
    stopVoice();
    stopChatVoice();
    syncScrollLock();
  }

  /* ============================================================
     6. MESSAGES ENREGISTRÉS (localStorage)
     ============================================================ */
  var MESSAGE_KEY = 'immo-messages';

  function loadMessages() {
    var raw = store.get(MESSAGE_KEY);
    if (!raw) { return []; }
    try {
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function saveMessage(message) {
    var list = loadMessages();
    message.id = Date.now();
    message.date = new Date().toISOString();
    list.unshift(message);
    store.set(MESSAGE_KEY, JSON.stringify(list.slice(0, 15)));
    renderSavedMessages();
  }

  function renderSavedMessages() {
    var container = $('#savedMessages');
    if (!container) { return; }

    var messages = loadMessages().slice(0, 4);
    container.innerHTML = '';
    container.hidden = messages.length === 0;
    if (!messages.length) { return; }

    messages.forEach(function (message) {
      var row = document.createElement('div');
      row.className = 'panel-row saved-row';

      var icon = document.createElement('span');
      icon.className = 'pr-icon';
      icon.innerHTML = message.type === 'vocal'
        ? '<i class="fa-solid fa-microphone" aria-hidden="true"></i>'
        : '<i class="fa-solid fa-comment-dots" aria-hidden="true"></i>';

      var main = document.createElement('div');
      main.className = 'pr-main';

      var title = document.createElement('strong');
      title.textContent = message.agent;

      var meta = document.createElement('span');
      meta.textContent = [
        message.type === 'vocal' ? t('msg.voice') : t('msg.text'),
        message.title,
        clock(message.date)
      ].filter(Boolean).join(' · ');

      main.appendChild(title);
      main.appendChild(meta);

      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn btn-ghost btn-mini';
      button.textContent = t('inbox.open');
      button.dataset.chat = message.agent;

      row.appendChild(icon);
      row.appendChild(main);
      row.appendChild(button);
      container.appendChild(row);
    });
  }

  /* ============================================================
     7. OUTILS ANNONCE
     ============================================================ */
  function propertyMeta(card) {
    var titleEl = $('.card-title', card);
    var descEl = $('.card-desc', card);
    return {
      title: titleEl ? titleEl.textContent.trim() : (card.dataset.title || ''),
      description: descEl ? descEl.textContent.trim() : '',
      agent: card.dataset.agent,
      phone: card.dataset.phone,
      lot: card.dataset.lot,
      ilot: card.dataset.ilot,
      image: card.dataset.image,
      priceLabel: card.dataset.priceLabel,
      commune: card.dataset.commune
    };
  }

  function miniProperty(card) {
    var meta = propertyMeta(card);
    return '<div class="mini-property">' +
      (meta.image ? '<img class="mp-thumb" src="' + escapeHtml(meta.image) + '" alt="" loading="lazy">' : '') +
      '<div class="mp-info">' +
        '<strong>' + escapeHtml(meta.title) + '</strong>' +
        '<span>' + escapeHtml(t('card.lot')) + ' ' + escapeHtml(meta.lot) + ' · ' +
          escapeHtml(t('card.ilot')) + ' ' + escapeHtml(meta.ilot) + ' · ' + escapeHtml(meta.commune) + '</span>' +
        '<em>' + escapeHtml(meta.priceLabel) + '</em>' +
      '</div>' +
    '</div>';
  }

  function telHref(phone) {
    return 'tel:' + String(phone).replace(/[^\d+]/g, '');
  }

  function whatsappHref(phone, text) {
    var digits = String(phone).replace(/\D/g, '');
    return 'https://wa.me/' + digits + '?text=' + encodeURIComponent(text || '');
  }

  /* ============================================================
     7b. MODALE DÉTAILS DU BIEN (galerie, équipements, visite)
     ============================================================ */
  var VISITS_KEY = 'immo-visits';
  var propertyIndex = null;

  var AMENITY_ICONS = {
    security: 'shield-halved',
    generator: 'bolt',
    pool: 'person-swimming',
    parking: 'square-parking',
    fiber: 'wifi',
    ac: 'snowflake'
  };

  function hasI18n(key) {
    return !!((I18N[currentLang] && I18N[currentLang][key] !== undefined) ||
      (I18N.fr && I18N.fr[key] !== undefined));
  }

  function loadPropertyIndex() {
    if (propertyIndex) { return propertyIndex; }
    propertyIndex = {};
    var node = document.getElementById('propertyData');
    if (node) {
      try {
        var list = JSON.parse(node.textContent || '[]');
        if (Array.isArray(list)) {
          list.forEach(function (item) {
            if (item && item.id !== undefined) { propertyIndex[String(item.id)] = item; }
          });
        }
      } catch (error) { propertyIndex = {}; }
    }
    return propertyIndex;
  }

  function propertyForCard(card) {
    var data = loadPropertyIndex()[String(card.dataset.id)] || {};
    var id = String(card.dataset.id || '');
    var type = card.dataset.type || data.type || '';
    var titleKey = 'property.' + id + '.title';
    var descKey = 'property.' + id + '.desc';
    return {
      id: id,
      title: hasI18n(titleKey) ? t(titleKey) : (data.title || card.dataset.title || ''),
      description: hasI18n(descKey) ? t(descKey) : (data.description || ''),
      type: type,
      isRent: type === 'location',
      price: parseInt(card.dataset.price, 10) || data.price || 0,
      pays: card.dataset.pays || data.pays || '',
      ville: card.dataset.ville || data.ville || '',
      commune: card.dataset.commune || data.commune || '',
      quartier: card.dataset.quartier || data.quartier || '',
      lot: card.dataset.lot || data.lot || '',
      ilot: card.dataset.ilot || data.ilot || '',
      agent: card.dataset.agent || data.agent || '',
      phone: card.dataset.phone || data.phone || '',
      image: card.dataset.image || data.image || '',
      imageAlt: data.image_alt || '',
      gallery: (Array.isArray(data.gallery) && data.gallery.length)
        ? data.gallery.slice(0, 4)
        : ((card.dataset.image || data.image) ? [card.dataset.image || data.image] : []),
      surface: data.surface || 0,
      bedrooms: data.bedrooms || 0,
      bathrooms: data.bathrooms || 0,
      rooms: data.rooms || 0,
      amenities: Array.isArray(data.amenities) ? data.amenities : [],
      landmarks: Array.isArray(data.landmarks) ? data.landmarks : [],
      verified: !!data.verified,
      lat: parseFloat(card.dataset.lat || data.lat || 0) || 0,
      lng: parseFloat(card.dataset.lng || data.lng || 0) || 0
    };
  }

  function wireDetailsGallery() {
    var main = $('#pdMainImg');
    var thumbs = $$('.pd-thumb');
    if (!main || !thumbs.length) { return; }
    thumbs.forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        var src = thumb.dataset.src;
        if (!src) { return; }
        main.src = src;
        thumbs.forEach(function (other) { other.classList.toggle('is-active', other === thumb); });
      });
    });
  }

  function wireVisitForm(property) {
    var form = $('#visitForm');
    if (!form) { return; }

    ['visitDate', 'visitName', 'visitPhone'].forEach(function (id) {
      var input = document.getElementById(id);
      if (input) { input.addEventListener('input', function () { clearFieldState(id); }); }
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var dateEl = $('#visitDate');
      var slotEl = $('#visitSlot');
      var nameEl = $('#visitName');
      var phoneEl = $('#visitPhone');

      var name = nameEl ? nameEl.value.trim() : '';
      var date = dateEl ? dateEl.value : '';
      var phone = phoneEl ? phoneEl.value : '';
      var firstInvalid = null;

      if (name.length < 2) { setFieldError('visitName', 'pd.errName'); if (!firstInvalid) { firstInvalid = nameEl; } }
      if (!date) { setFieldError('visitDate', 'pd.errDate'); if (!firstInvalid) { firstInvalid = dateEl; } }
      if (!validIvorianPhone(phone)) { setFieldError('visitPhone', 'reg.errPhone'); if (!firstInvalid) { firstInvalid = phoneEl; } }
      if (firstInvalid) { firstInvalid.focus(); return; }

      var visits = readJson(VISITS_KEY, []);
      if (!Array.isArray(visits)) { visits = []; }
      visits.unshift({
        propertyId: property.id,
        propertyTitle: property.title,
        place: [property.quartier, property.commune, property.ville].filter(Boolean).join(', '),
        date: date,
        slot: slotEl ? slotEl.value : '',
        name: name,
        phone: phone,
        createdAt: new Date().toISOString()
      });
      writeJson(VISITS_KEY, visits.slice(0, 50));

      closeModal();
      toast(t('pd.visitSaved'));
    });
  }

  function detailsModal(card) {
    var property = propertyForCard(card);
    if (!property.title) { return; }

    var place = [property.quartier, property.commune, property.ville].filter(Boolean).join(', ');
    var mapsHref = 'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent(place + ', ' + property.pays);

    var images = property.gallery;
    var mainImage = images[0] || property.image;
    var priceHtml = escapeHtml(formatFcfa(property.price)) +
      (property.isRent ? '<small>' + escapeHtml(t('pd.perMonth')) + '</small>' : '');

    var thumbsHtml = images.map(function (src, index) {
      return '<button type="button" class="pd-thumb' + (index === 0 ? ' is-active' : '') + '"' +
        ' data-src="' + escapeHtml(src) + '" aria-label="' + escapeHtml(property.title + ' — ' + (index + 1)) + '">' +
        '<img src="' + escapeHtml(src) + '" alt="" loading="lazy">' +
      '</button>';
    }).join('');

    var gallery =
      '<div class="pd-gallery">' +
        '<div class="pd-main">' +
          '<img id="pdMainImg" src="' + escapeHtml(mainImage) + '" alt="' +
            escapeHtml(property.imageAlt || property.title) + '" loading="lazy">' +
          '<span class="badge ' + (property.isRent ? 'badge-green' : 'badge-orange') + '">' +
            escapeHtml(property.isRent ? t('card.rent') : t('card.sale')) + '</span>' +
          (property.verified
            ? '<span class="pd-verified"><i class="fa-solid fa-check" aria-hidden="true"></i>' +
                escapeHtml(t('pd.verified')) + '</span>'
            : '') +
          '<div class="pd-price">' + priceHtml + '</div>' +
        '</div>' +
        (thumbsHtml
          ? '<div class="pd-thumbs" role="group" aria-label="' + escapeHtml(t('pd.gallery')) + '">' + thumbsHtml + '</div>'
          : '') +
      '</div>';

    var specs = [];
    if (property.surface) { specs.push(['ruler-combined', property.surface + ' m²', t('pd.surface')]); }
    if (property.bedrooms) { specs.push(['bed', property.bedrooms, t('pd.bedrooms')]); }
    if (property.rooms) { specs.push(['door-open', property.rooms, t('pd.rooms')]); }
    if (property.bathrooms) { specs.push(['bath', property.bathrooms, t('pd.bathrooms')]); }

    var specsHtml = specs.length
      ? '<div class="pd-specs">' + specs.map(function (item) {
          return '<div class="pd-spec">' +
            '<i class="fa-solid fa-' + item[0] + '" aria-hidden="true"></i>' +
            '<strong>' + escapeHtml(String(item[1])) + '</strong>' +
            '<span>' + escapeHtml(item[2]) + '</span>' +
          '</div>';
        }).join('') + '</div>'
      : '';

    var amenitiesHtml = property.amenities.length
      ? '<div class="pd-amenities">' + property.amenities.map(function (key) {
          var icon = AMENITY_ICONS[key] || 'circle-check';
          return '<span class="pd-amenity"><i class="fa-solid fa-' + icon + '" aria-hidden="true"></i>' +
            escapeHtml(t('pd.amenity.' + key)) + '</span>';
        }).join('') + '</div>'
      : '';

    var landmarksHtml = property.landmarks.length
      ? '<ul class="pd-landmarks">' + property.landmarks.map(function (item) {
          return '<li><i class="fa-solid fa-location-arrow" aria-hidden="true"></i>' + escapeHtml(item) + '</li>';
        }).join('') + '</ul>'
      : '';

    var agentHtml =
      '<div class="pd-agent-card">' +
        '<span class="pd-agent-avatar" aria-hidden="true">' + escapeHtml(initials(property.agent)) + '</span>' +
        '<div class="pd-agent-info">' +
          '<strong>' + escapeHtml(property.agent) + '</strong>' +
          '<span>' + escapeHtml(t('pd.agent')) + '</span>' +
          '<a class="pd-agent-phone" href="' + escapeHtml(telHref(property.phone)) + '">' +
            escapeHtml(property.phone) + '</a>' +
        '</div>' +
        '<div class="pd-agent-actions">' +
          '<a class="btn btn-ghost btn-mini" href="' + escapeHtml(telHref(property.phone)) + '">' +
            '<i class="fa-solid fa-phone" aria-hidden="true"></i><span>' + escapeHtml(t('card.call')) + '</span></a>' +
          '<a class="btn btn-green btn-mini" href="' + escapeHtml(whatsappHref(property.phone, property.title)) +
            '" target="_blank" rel="noopener">' +
            '<i class="fa-brands fa-whatsapp" aria-hidden="true"></i><span>' + escapeHtml(t('pd.whatsapp')) + '</span></a>' +
        '</div>' +
      '</div>';

    var visitHtml =
      '<form class="stack pd-visit-form" id="visitForm" novalidate>' +
        '<div class="pd-visit-grid">' +
          '<label class="field">' +
            '<span>' + escapeHtml(t('pd.date')) + '</span>' +
            '<input type="date" id="visitDate">' +
            '<em class="field-error" data-error-for="visitDate" hidden></em>' +
          '</label>' +
          '<label class="field">' +
            '<span>' + escapeHtml(t('pd.slot')) + '</span>' +
            '<select id="visitSlot">' +
              '<option value="morning">' + escapeHtml(t('pd.slotMorning')) + '</option>' +
              '<option value="afternoon">' + escapeHtml(t('pd.slotAfternoon')) + '</option>' +
              '<option value="evening">' + escapeHtml(t('pd.slotEvening')) + '</option>' +
            '</select>' +
          '</label>' +
        '</div>' +
        '<label class="field">' +
          '<span>' + escapeHtml(t('pd.visitorName')) + '</span>' +
          '<input type="text" id="visitName" autocomplete="name" placeholder="' +
            escapeHtml(t('pd.visitorName')) + '">' +
          '<em class="field-error" data-error-for="visitName" hidden></em>' +
        '</label>' +
        '<label class="field">' +
          '<span>' + escapeHtml(t('pd.phone')) + '</span>' +
          phoneFieldHtml('visitPhone', '07 00 00 00 00') +
          '<em class="field-error" data-error-for="visitPhone" hidden></em>' +
        '</label>' +
        '<div class="modal-actions">' +
          '<button type="button" class="btn btn-ghost" data-close-modal>' + escapeHtml(t('modal.cancel')) + '</button>' +
          '<button type="submit" class="btn btn-orange">' + escapeHtml(t('pd.confirmVisit')) + '</button>' +
        '</div>' +
      '</form>';

    var body =
      gallery +
      '<div class="pd-body">' +
        (specsHtml
          ? '<section class="pd-section"><h4 class="pd-h">' + escapeHtml(t('pd.features')) + '</h4>' + specsHtml + '</section>'
          : '') +
        '<section class="pd-section">' +
          '<h4 class="pd-h">' + escapeHtml(t('pd.description')) + '</h4>' +
          '<p class="pd-desc">' + escapeHtml(property.description) + '</p>' +
        '</section>' +
        (amenitiesHtml
          ? '<section class="pd-section"><h4 class="pd-h">' + escapeHtml(t('pd.amenities')) + '</h4>' + amenitiesHtml + '</section>'
          : '') +
        '<section class="pd-section">' +
          '<h4 class="pd-h">' + escapeHtml(t('pd.location')) + '</h4>' +
          '<div class="pd-map">' +
            '<div class="pd-map-visual" aria-hidden="true">' +
              '<i class="fa-solid fa-location-dot"></i>' +
              '<span>' + escapeHtml(property.quartier + ', ' + property.commune) + '</span>' +
            '</div>' +
            '<div class="pd-map-info">' +
              '<p class="pd-address"><i class="fa-solid fa-map-pin" aria-hidden="true"></i>' +
                escapeHtml(place) + '</p>' +
              (landmarksHtml
                ? '<p class="pd-nearby-label">' + escapeHtml(t('pd.nearby')) + '</p>' + landmarksHtml
                : '') +
              '<a class="btn btn-ghost btn-mini pd-maps-link" href="' + escapeHtml(mapsHref) +
                '" target="_blank" rel="noopener">' +
                '<i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>' +
                '<span>' + escapeHtml(t('pd.openMaps')) + '</span></a>' +
            '</div>' +
          '</div>' +
        '</section>' +
        '<section class="pd-section"><h4 class="pd-h">' + escapeHtml(t('pd.agent')) + '</h4>' + agentHtml + '</section>' +
        '<section class="pd-section pd-visit">' +
          '<h4 class="pd-h"><i class="fa-regular fa-calendar-check" aria-hidden="true"></i> ' +
            escapeHtml(t('pd.schedule')) + '</h4>' +
          visitHtml +
        '</section>' +
      '</div>';

    openModal(property.title, place, body, { wide: true });
    wireDetailsGallery();
    wireVisitForm(property);
  }

  /* ============================================================
     8. MODALE MESSAGE
     ============================================================ */
  function messageModal(card) {
    var meta = propertyMeta(card);
    var template = t('msg.template', {
      agent: meta.agent,
      title: meta.title,
      lot: meta.lot,
      ilot: meta.ilot
    });

    openModal(
      t('modal.messageTitle'),
      meta.agent + ' · ' + meta.priceLabel,
      miniProperty(card) +
      '<form class="stack" id="msgForm">' +
        '<div class="recipient-row">' +
          '<span class="avatar" aria-hidden="true">' + escapeHtml(initials(meta.agent)) + '</span>' +
          '<div class="recipient-main"><strong>' + escapeHtml(meta.agent) + '</strong>' +
            '<span>' + escapeHtml(t('modal.recipient')) + '</span></div>' +
          '<span class="status-chip is-on">' + escapeHtml(t('modal.verifiedAgent')) + '</span>' +
        '</div>' +
        '<label class="field">' +
          '<span>' + escapeHtml(t('modal.messageLabel')) + '</span>' +
          '<textarea id="msgText" rows="4" required></textarea>' +
        '</label>' +
        '<div class="modal-actions">' +
          '<button type="button" class="btn btn-ghost" data-close-modal>' + escapeHtml(t('modal.cancel')) + '</button>' +
          '<button type="submit" class="btn btn-orange">' + escapeHtml(t('modal.send')) + '</button>' +
        '</div>' +
      '</form>'
    );

    var textarea = $('#msgText');
    if (textarea) {
      textarea.value = template;
      textarea.focus();
      textarea.setSelectionRange(textarea.value.length, textarea.value.length);
    }

    var form = $('#msgForm');
    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var body = textarea ? textarea.value.trim() : '';
        if (!body) { return; }

        saveMessage({
          type: 'text',
          agent: meta.agent,
          title: meta.title,
          lot: meta.lot,
          ilot: meta.ilot,
          body: body
        });

        closeModal();
        toast(t('toast.sent', { agent: meta.agent }));
      });
    }
  }

  /* ============================================================
     9. MODALE VOCALE
     ============================================================ */
  var voiceTimer = null;
  var voiceSeconds = 0;
  var voiceRecording = false;

  function stopVoice() {
    if (voiceTimer) { window.clearInterval(voiceTimer); }
    voiceTimer = null;
    voiceRecording = false;
    voiceSeconds = 0;
  }

  function voiceModal(card) {
    var meta = propertyMeta(card);

    openModal(
      t('modal.voiceTitle'),
      meta.agent + ' · ' + meta.priceLabel,
      miniProperty(card) +
      '<div class="voice-box">' +
        '<button type="button" class="voice-btn" id="voiceBtn" aria-label="' + escapeHtml(t('modal.voiceIdle')) + '"><i class="fa-solid fa-microphone" aria-hidden="true"></i></button>' +
        '<div class="voice-meta">' +
          '<strong id="voiceStatus">' + escapeHtml(t('modal.voiceIdle')) + '</strong>' +
          '<span id="voiceTimer">00:00</span>' +
        '</div>' +
      '</div>' +
      '<p class="hint">' + escapeHtml(t('modal.voiceHint')) + '</p>' +
      '<ul class="voice-list" id="voiceList"></ul>' +
      '<div class="modal-actions">' +
        '<button type="button" class="btn btn-ghost" data-close-modal>' + escapeHtml(t('modal.cancel')) + '</button>' +
        '<button type="button" class="btn btn-orange" id="voiceSend" disabled>' + escapeHtml(t('modal.voiceSend')) + '</button>' +
      '</div>'
    );

    var button = $('#voiceBtn');
    var status = $('#voiceStatus');
    var timer = $('#voiceTimer');
    var list = $('#voiceList');
    var send = $('#voiceSend');
    var lastDuration = 0;

    function stopRecording() {
      if (!voiceRecording) { return; }
      voiceRecording = false;
      if (voiceTimer) { window.clearInterval(voiceTimer); }
      voiceTimer = null;

      button.classList.remove('is-recording');
      button.innerHTML = '<i class="fa-solid fa-microphone" aria-hidden="true"></i>';
      button.setAttribute('aria-label', t('modal.voiceIdle'));
      status.textContent = t('modal.voiceIdle');

      lastDuration = Math.max(voiceSeconds, 1);
      timer.textContent = formatTime(lastDuration);
      list.innerHTML = '<li>' +
        '<span class="v-play" aria-hidden="true"><i class="fa-solid fa-play"></i></span>' +
        '<span class="v-wave" aria-hidden="true"></span>' +
        '<span class="v-dur">' + formatTime(lastDuration) + '</span>' +
      '</li>';
      send.disabled = false;
      voiceSeconds = 0;
    }

    button.addEventListener('click', function () {
      if (voiceRecording) {
        stopRecording();
        return;
      }

      voiceRecording = true;
      voiceSeconds = 0;
      lastDuration = 0;
      list.innerHTML = '';
      send.disabled = true;
      button.classList.add('is-recording');
      button.innerHTML = '<i class="fa-solid fa-stop" aria-hidden="true"></i>';
      button.setAttribute('aria-label', t('modal.recording'));
      status.textContent = t('modal.recording');
      timer.textContent = '00:00';

      voiceTimer = window.setInterval(function () {
        voiceSeconds += 1;
        timer.textContent = formatTime(voiceSeconds);
        if (voiceSeconds >= 60) { stopRecording(); }
      }, 1000);
    });

    if (send) {
      send.addEventListener('click', function () {
        if (!lastDuration) { return; }
        saveMessage({
          type: 'vocal',
          agent: meta.agent,
          title: meta.title,
          lot: meta.lot,
          ilot: meta.ilot,
          duration: formatTime(lastDuration),
          body: ''
        });
        closeModal();
        toast(t('toast.vocalSent', { agent: meta.agent }));
      });
    }
  }

  /* ============================================================
     10. MODALE DOCUMENTS (Titre Foncier / Attestation Villageoise)
     ============================================================ */
  function realEstateDocs(card) {
    var meta = propertyMeta(card);
    var year = new Date().getFullYear();
    return [
      {
        key: 'doc.tf',
        ref: 'TF-' + year + '-' + meta.lot,
        meta: 'PDF · 2,4 Mo',
        content: 'Titre Foncier n° ' + meta.lot + '/' + meta.ilot + ' — ' + meta.commune
      },
      {
        key: 'doc.av',
        ref: 'AV-' + (year - 1) + '-' + meta.ilot,
        meta: 'PDF · 1,1 Mo',
        content: 'Attestation Villageoise n° ' + meta.ilot + ' — ' + meta.commune
      },
      {
        key: 'doc.plan',
        ref: 'PLAN-' + meta.lot + '-' + meta.ilot,
        meta: 'PDF · 620 Ko',
        content: 'Plan de situation — Lot ' + meta.lot + ' / Îlot ' + meta.ilot
      },
      {
        key: 'doc.acd',
        ref: 'ACD-' + (year - 2) + '-' + meta.lot,
        meta: 'PDF · 980 Ko',
        content: 'Attestation de Cession de Droits — Lot ' + meta.lot
      },
      {
        key: 'doc.planCad',
        ref: 'CAD-' + meta.lot + '-' + meta.ilot,
        meta: 'PDF · 1,4 Mo',
        content: 'Plan cadastral — Lot ' + meta.lot + ' / Îlot ' + meta.ilot + ' — ' + meta.commune
      },
      {
        key: 'doc.contrat',
        ref: 'BAIL-' + year + '-' + meta.lot,
        meta: 'PDF · 340 Ko',
        content: 'Contrat type de bail — Lot ' + meta.lot + ' / Îlot ' + meta.ilot
      }
    ];
  }

  function downloadDoc(name, content) {
    try {
      var blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      var link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = name.replace(/[^\w\-]+/g, '-') + '.txt';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(function () { URL.revokeObjectURL(link.href); }, 1200);
    } catch (error) { /* téléchargement non supporté */ }
    toast(t('toast.download', { name: name }));
  }

  function filesModal(card) {
    var meta = propertyMeta(card);
    var docs = realEstateDocs(card);

    function fileContent(doc) {
      return [
        'IMMO-WORLD — DOCUMENT DE DÉMONSTRATION',
        '----------------------------------------',
        'Bien : ' + meta.title,
        'Localisation : ' + meta.commune + ', ' + card.dataset.ville,
        'Lot ' + meta.lot + ' / Îlot ' + meta.ilot,
        'Document : ' + t(doc.key) + ' (' + doc.ref + ')',
        doc.content,
        'Agent : ' + meta.agent + ' — ' + meta.phone,
        '',
        'Fichier généré pour la démonstration IMMO-WORLD. Aucune valeur juridique.'
      ].join('\n');
    }

    function downloadOne(doc) {
      downloadDoc(t(doc.key) + '-' + meta.lot, fileContent(doc));
    }

    var rows = docs.map(function (doc, index) {
      return '<li>' +
        '<span class="file-icon" aria-hidden="true"><i class="fa-solid fa-file-lines"></i></span>' +
        '<div class="file-main">' +
          '<strong>' + escapeHtml(t(doc.key)) + '</strong>' +
          '<span>' + escapeHtml(doc.ref + ' · ' + doc.meta) + '</span>' +
        '</div>' +
        '<span class="verified-pill"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> ' + escapeHtml(t('modal.verified')) + '</span>' +
        '<button type="button" class="btn btn-ghost btn-mini" data-doc-preview="' + index + '">' +
          escapeHtml(t('modal.preview')) +
        '</button>' +
        '<button type="button" class="btn btn-ghost btn-mini" data-doc="' + index + '">' +
          escapeHtml(t('modal.download')) +
        '</button>' +
      '</li>';
    }).join('');

    openModal(
      t('modal.filesTitle'),
      meta.title,
      miniProperty(card) +
      '<div class="docs-status"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i>' +
        '<strong>' + escapeHtml(t('modal.filesVerified')) + '</strong>' +
        '<span>Lot ' + escapeHtml(meta.lot) + ' · Îlot ' + escapeHtml(meta.ilot) + '</span>' +
      '</div>' +
      '<ul class="file-list">' + rows + '</ul>' +
      '<p class="hint">' + escapeHtml(t('modal.docsHint')) + '</p>'
    );

    $$('[data-doc]', modal).forEach(function (button) {
      button.addEventListener('click', function () {
        var doc = docs[parseInt(button.dataset.doc, 10)];
        if (doc) { downloadOne(doc); }
      });
    });

    $$('[data-doc-preview]', modal).forEach(function (button) {
      button.addEventListener('click', function () {
        var doc = docs[parseInt(button.dataset.docPreview, 10)];
        if (!doc) { return; }

        openModal(
          t('modal.previewTitle'),
          t(doc.key),
          miniProperty(card) +
          '<div class="doc-preview">' +
            '<div class="doc-preview-head">' +
              '<span class="file-icon" aria-hidden="true"><i class="fa-solid fa-file-lines"></i></span>' +
              '<div class="file-main"><strong>' + escapeHtml(t(doc.key)) + '</strong>' +
                '<span>' + escapeHtml(doc.ref + ' · ' + doc.meta) + '</span></div>' +
            '</div>' +
            '<pre class="doc-preview-body">' + escapeHtml(fileContent(doc)) + '</pre>' +
          '</div>' +
          '<div class="modal-actions">' +
            '<button type="button" class="btn btn-ghost" data-close-modal>' + escapeHtml(t('modal.close')) + '</button>' +
            '<button type="button" class="btn btn-orange" data-doc-download>' + escapeHtml(t('modal.download')) + '</button>' +
          '</div>'
        );

        var download = $('[data-doc-download]', modal);
        if (download) {
          download.addEventListener('click', function () { downloadOne(doc); });
        }
      });
    });
  }

  /* ============================================================
     11. MODALE APPEL (Audio / Vidéo)
     ============================================================ */
  function callModal(card) {
    var meta = propertyMeta(card);
    var text = t('msg.template', {
      agent: meta.agent,
      title: meta.title,
      lot: meta.lot,
      ilot: meta.ilot
    });

    openModal(
      t('modal.callTitle'),
      meta.title,
      '<div class="call-agent">' +
        '<span class="call-avatar" aria-hidden="true">' + escapeHtml(initials(meta.agent)) + '</span>' +
        '<div class="call-agent-main">' +
          '<strong>' + escapeHtml(meta.agent) + '</strong>' +
          '<span>' + escapeHtml(t('modal.verifiedAgent')) + ' · ' + escapeHtml(meta.commune) + '</span>' +
        '</div>' +
        '<span class="status-chip is-on"><i class="fa-solid fa-circle-check" aria-hidden="true"></i></span>' +
      '</div>' +
      '<a class="phone-number" href="' + escapeHtml(telHref(meta.phone)) + '">' + escapeHtml(meta.phone) + '</a>' +
      '<div class="call-actions">' +
        '<a class="btn btn-orange" href="' + escapeHtml(telHref(meta.phone)) + '"><i class="fa-solid fa-phone" aria-hidden="true"></i> ' + escapeHtml(t('modal.callAudio')) + '</a>' +
        '<a class="btn btn-green" href="' + escapeHtml(whatsappHref(meta.phone, text)) + '" target="_blank" rel="noopener"><i class="fa-solid fa-video" aria-hidden="true"></i> ' + escapeHtml(t('modal.callVideo')) + '</a>' +
      '</div>' +
      '<button type="button" class="btn btn-ghost btn-block" id="copyPhone">' + escapeHtml(t('modal.callCopy')) + '</button>' +
      '<p class="hint">' + escapeHtml(t('modal.callHint')) + '</p>'
    );

    var copy = $('#copyPhone');
    if (copy) {
      copy.addEventListener('click', function () {
        var write = function () {
          toast(t('toast.copied'));
          copy.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i> ' + escapeHtml(meta.phone);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(meta.phone).then(write).catch(function () { write(); });
        } else {
          var helper = document.createElement('textarea');
          helper.value = meta.phone;
          document.body.appendChild(helper);
          helper.select();
          try { document.execCommand('copy'); } catch (error) { /* ignoré */ }
          helper.remove();
          write();
        }
      });
    }
  }

  /* ============================================================
     12. RECHERCHE / FILTRES + GEOLOCALISATION + CARTE
     ============================================================ */
  var searchForm = $('#searchForm');
  var citySelect = $('#f-ville');
  var communeSelect = $('#f-commune');
  var grid = $('#propertyGrid');
  var cards = grid ? $$('.property-card', grid) : [];
  var resultCount = $('#resultCount');
  var emptyState = $('#emptyState');
  var chips = $$('.chip[data-type-filter]');
  var activeType = 'all';
  // Geolocation / map state (frontend-only demo; no API key).
  var userCoords = null; // {lat,lng}
  var activeViewMode = 'list';
  var propertyMap = null;
  var propertyMapMarkers = [];
  var ABIDJAN_CENTER = { lat: 5.3167, lng: -4.0167 }; // Plateau fallback

  function haversineKm(lat1, lon1, lat2, lon2) {
    function toRad(v) { return v * Math.PI / 180; }
    var R = 6371;
    var dLat = toRad(lat2 - lat1);
    var dLon = toRad(lon2 - lon1);
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function propertyCoords(card) {
    var lat = parseFloat(card.dataset.lat || '0');
    var lng = parseFloat(card.dataset.lng || '0');
    if (!lat || !lng) { return null; }
    return { lat: lat, lng: lng };
  }

  function formatDistanceKm(km) {
    if (!isFinite(km)) { return ''; }
    var v = km < 10 ? (Math.round(km * 10) / 10).toFixed(1) : String(Math.round(km));
    return v;
  }

  function ensureDistanceBadge(card) {
    var badge = card.querySelector('.distance-badge');
    if (!badge) {
      badge = document.createElement('span');
      badge.className = 'distance-badge';
      badge.hidden = true;
      var media = card.querySelector('.card-media');
      if (media) { media.appendChild(badge); }
    }
    return badge;
  }

  function updateDistanceBadges() {
    cards.forEach(function (card) {
      var badge = ensureDistanceBadge(card);
      var coords = propertyCoords(card);
      if (!userCoords || !coords) {
        card.dataset.distanceKm = '';
        badge.hidden = true;
        badge.textContent = '';
        return;
      }
      var km = haversineKm(userCoords.lat, userCoords.lng, coords.lat, coords.lng);
      card.dataset.distanceKm = String(km);
      badge.hidden = false;
      badge.innerHTML = '<i class="fa-solid fa-location-dot" aria-hidden="true"></i> ' + escapeHtml(t('catalog.kmAway', { km: formatDistanceKm(km) }));
    });
  }

  function sortCardsByDistanceIfActive() {
    if (!grid || !userCoords) { return; }
    var sorted = cards.slice().sort(function (a, b) {
      var da = parseFloat(a.dataset.distanceKm || '999999');
      var db = parseFloat(b.dataset.distanceKm || '999999');
      if (!isFinite(da)) da = 999999;
      if (!isFinite(db)) db = 999999;
      if (da !== db) return da - db;
      return (parseInt(a.dataset.id, 10) || 0) - (parseInt(b.dataset.id, 10) || 0);
    });
    sorted.forEach(function (card) { grid.appendChild(card); });
  }

  function getVisiblePropertyCards() {
    return cards.filter(function (card) { return !card.classList.contains('is-hidden'); });
  }

  function populateCommunes() {
    if (!communeSelect) { return; }
    var previous = communeSelect.value;
    var city = citySelect ? citySelect.value : '';
    var list;
    if (city && CITY_COMMUNES[city]) {
      list = CITY_COMMUNES[city];
    } else {
      // Aucune ville sélectionnée : proposer toutes les communes connues.
      list = [];
      Object.keys(CITY_COMMUNES).forEach(function (name) {
        CITY_COMMUNES[name].forEach(function (commune) {
          if (list.indexOf(commune) === -1) { list.push(commune); }
        });
      });
    }

    communeSelect.innerHTML = '';
    var all = document.createElement('option');
    all.value = '';
    all.textContent = t('search.allCommunes');
    communeSelect.appendChild(all);

    list.forEach(function (commune) {
      var option = document.createElement('option');
      option.value = commune;
      option.textContent = commune;
      communeSelect.appendChild(option);
    });

    if (previous && list.indexOf(previous) !== -1) {
      communeSelect.value = previous;
    } else {
      communeSelect.value = '';
    }

    communeSelect.disabled = list.length === 0;
  }

  function applyFilters() {
    if (!searchForm) { return; }

    var pays = $('#f-pays').value;
    var ville = citySelect ? citySelect.value : '';
    var commune = communeSelect ? communeSelect.value : '';
    var communeNeedle = commune.trim().toLowerCase();
    var quartier = $('#f-quartier').value.trim().toLowerCase();
    var maxPrice = parseInt($('#f-prix').value, 10);
    var hasMaxPrice = Number.isFinite(maxPrice) && maxPrice > 0;
    var visible = 0;

    cards.forEach(function (card) {
      var titleEl = $('.card-title', card);
      var descEl = $('.card-desc', card);
      var haystack = [
        card.dataset.quartier,
        card.dataset.commune,
        card.dataset.ville,
        card.dataset.title,
        titleEl ? titleEl.textContent : '',
        descEl ? descEl.textContent : ''
      ].join(' ').toLowerCase();

      var cardCommune = (card.dataset.commune || '').toLowerCase();
      var price = parseInt(card.dataset.price, 10);
      var matches =
        (!pays || card.dataset.pays === pays) &&
        (!ville || card.dataset.ville === ville) &&
        (!communeNeedle || cardCommune.indexOf(communeNeedle) !== -1) &&
        (!quartier || haystack.indexOf(quartier) !== -1) &&
        (!hasMaxPrice || price <= maxPrice) &&
        (activeType === 'all' || card.dataset.type === activeType);

      card.classList.toggle('is-hidden', !matches);
      if (matches) { visible += 1; }
    });

    if (resultCount) { resultCount.textContent = String(visible); }
    if (emptyState) { emptyState.hidden = visible > 0; }
    if (activeViewMode === 'map') { renderPropertyMap(); }
    return visible;
  }

  function resetFilters() {
    if (!searchForm) { return; }
    searchForm.reset();
    activeType = 'all';
    chips.forEach(function (chip) {
      chip.classList.toggle('is-active', chip.dataset.typeFilter === 'all');
    });
    populateCommunes();
    applyFilters();
    if (activeViewMode === 'map') { renderPropertyMap(); }
    toast(t('toast.reset'));
  }

  function ensurePropertyMap() {
    if (propertyMap) { return propertyMap; }
    var el = document.getElementById('propertyMap');
    if (!el || typeof L === 'undefined') { return null; }
    propertyMap = L.map(el, { scrollWheelZoom: false });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(propertyMap);
    propertyMap.setView([ABIDJAN_CENTER.lat, ABIDJAN_CENTER.lng], 11);
    // In case the container was hidden at init time.
    setTimeout(function () { try { propertyMap.invalidateSize(); } catch (e) {} }, 0);
    return propertyMap;
  }

  function clearPropertyMapMarkers() {
    propertyMapMarkers.forEach(function (m) { try { propertyMap.removeLayer(m); } catch (e) {} });
    propertyMapMarkers = [];
  }

  function renderPropertyMap() {
    var map = ensurePropertyMap();
    if (!map) { return; }
    clearPropertyMapMarkers();
    var visible = getVisiblePropertyCards();
    var bounds = [];

    visible.forEach(function (card) {
      var coords = propertyCoords(card);
      if (!coords) { return; }
      var marker = L.marker([coords.lat, coords.lng]).addTo(map);
      var title = card.dataset.title || (card.querySelector('.card-title') ? card.querySelector('.card-title').textContent : '');
      var price = card.dataset.priceLabel || '';
      var place = [card.dataset.quartier, card.dataset.commune].filter(Boolean).join(', ');
      var dist = card.dataset.distanceKm ? t('catalog.kmAway', { km: formatDistanceKm(parseFloat(card.dataset.distanceKm)) }) : '';
      var popup = '<div class="map-popup">' +
        '<strong class="map-popup-title">' + escapeHtml(title) + '</strong>' +
        '<div class="map-popup-price">' + escapeHtml(price) + '</div>' +
        '<div class="map-popup-place">' + escapeHtml(place) + '</div>' +
        (dist ? '<div class="map-popup-distance"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> ' + escapeHtml(dist) + '</div>' : '') +
        '<button type="button" class="btn btn-orange btn-mini map-popup-btn" data-map-details="' + escapeAttr(card.dataset.id || '') + '">' + escapeHtml(t('card.details')) + '</button>' +
      '</div>';
      marker.bindPopup(popup);
      propertyMapMarkers.push(marker);
      bounds.push([coords.lat, coords.lng]);
    });

    if (userCoords) {
      var you = L.circleMarker([userCoords.lat, userCoords.lng], {
        radius: 7, color: '#2563EB', weight: 2, fillColor: '#3B82F6', fillOpacity: 0.9
      }).addTo(map);
      you.bindPopup('<strong>' + escapeHtml(t('catalog.nearMeActive')) + '</strong>');
      propertyMapMarkers.push(you);
      bounds.push([userCoords.lat, userCoords.lng]);
    }

    if (bounds.length > 1) {
      map.fitBounds(bounds, { padding: [28, 28], maxZoom: 14 });
    } else if (bounds.length === 1) {
      map.setView(bounds[0], 13);
    } else {
      map.setView([ABIDJAN_CENTER.lat, ABIDJAN_CENTER.lng], 11);
    }

    var note = document.getElementById('propertyMapNote');
    if (note) {
      note.textContent = visible.length ? t('catalog.mapHint') : t('catalog.mapNoResults');
    }
  }

  function setCatalogViewMode(mode) {
    activeViewMode = mode === 'map' ? 'map' : 'list';
    var list = grid;
    var mapWrap = document.getElementById('propertyMapWrap');
    if (list) { list.hidden = activeViewMode === 'map'; }
    if (mapWrap) { mapWrap.hidden = activeViewMode !== 'map'; }
    $$('.view-toggle-btn[data-view-mode]').forEach(function (btn) {
      var active = btn.getAttribute('data-view-mode') === activeViewMode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (activeViewMode === 'map') {
      renderPropertyMap();
      // Important: Leaflet needs invalidateSize after container becomes visible.
      setTimeout(function () {
        if (propertyMap) {
          try { propertyMap.invalidateSize(); } catch (e) {}
          renderPropertyMap();
        }
      }, 60);
    }
  }

  function requestUserLocation() {
    var btn = document.getElementById('nearMeBtn');
    if (btn) { btn.classList.add('is-loading'); btn.disabled = true; }
    toast(t('catalog.locating'));

    function applyCoords(lat, lng, fromFallback) {
      userCoords = { lat: lat, lng: lng };
      updateDistanceBadges();
      sortCardsByDistanceIfActive();
      applyFilters(); // refresh visible count / map
      if (btn) {
        btn.classList.remove('is-loading');
        btn.disabled = false;
        btn.classList.add('is-active');
      }
      if (fromFallback) {
        toast(t('catalog.locationDenied'));
      } else {
        toast(t('catalog.locationReady'));
      }
      if (activeViewMode === 'map') { renderPropertyMap(); }
    }

    if (!navigator.geolocation) {
      applyCoords(ABIDJAN_CENTER.lat, ABIDJAN_CENTER.lng, true);
      return;
    }

    navigator.geolocation.getCurrentPosition(function (pos) {
      applyCoords(pos.coords.latitude, pos.coords.longitude, false);
    }, function () {
      applyCoords(ABIDJAN_CENTER.lat, ABIDJAN_CENTER.lng, true);
    }, { enableHighAccuracy: true, timeout: 8000, maximumAge: 300000 });
  }

  /* ============================================================
     12b. INSCRIPTION & AUTHENTIFICATION
     ============================================================ */
  var regRoles = ['bailleur', 'agence', 'locataire'];
  var regRoleLabels = { bailleur: 'reg.roleBailleur', agence: 'reg.roleAgence', locataire: 'reg.roleLocataire' };
  var regRoleHints = { bailleur: 'reg.hint.bailleur', agence: 'reg.hint.agence', locataire: 'reg.hint.locataire' };
  var regRoleAliases = { bien: 'bailleur', bailleur: 'bailleur', agence: 'agence', agent: 'agence', locataire: 'locataire' };

  var activeRegRole = 'bailleur';
  var roleTabs = $$('.role-tab');
  var roleHint = $('#roleHint');
  var authSwitchBtns = $$('.auth-switch-btn');
  var registerForm = $('#registerForm');
  var loginForm = $('#loginForm');

  function setRegRole(role) {
    var resolved = regRoleAliases[role] || role;
    if (regRoles.indexOf(resolved) === -1) { resolved = 'bailleur'; }
    activeRegRole = resolved;

    roleTabs.forEach(function (tab) {
      var isActive = tab.dataset.regRole === resolved;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    if (roleHint) {
      roleHint.setAttribute('data-i18n', regRoleHints[resolved]);
      roleHint.textContent = t(regRoleHints[resolved]);
    }
  }

  function setAuthMode(mode) {
    var isLogin = mode === 'login';
    authSwitchBtns.forEach(function (button) {
      var isActive = button.dataset.authMode === mode;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    // Bascule déterministe : inscription et connexion ne sont jamais visibles ensemble.
    if (registerForm) { registerForm.hidden = isLogin; }
    $$('.reg-register-only', viewSheet).forEach(function (element) { element.hidden = isLogin; });
    if (loginForm) { loginForm.hidden = !isLogin; }

    // Classe de mode sur le panneau : permet un habillage uniforme (hauteur fixe).
    var authPanel = viewSheet && $('.view-panel[data-view="inscription"]', viewSheet);
    if (authPanel) { authPanel.classList.toggle('is-login', isLogin); }

    // Garde l'en-tête et la bascule visibles après le changement de vue.
    var panel = viewSheet && $('.view-panel.is-open', viewSheet);
    if (panel) { panel.scrollTop = 0; }
  }

  roleTabs.forEach(function (tab) {
    tab.addEventListener('click', function () { setRegRole(tab.dataset.regRole); });
  });

  authSwitchBtns.forEach(function (button) {
    button.addEventListener('click', function () { setAuthMode(button.dataset.authMode); });
  });

  /* Affichage / masquage du mot de passe */
  $$('[data-toggle-password]').forEach(function (button) {
    button.addEventListener('click', function () {
      var input = document.getElementById(button.dataset.togglePassword);
      if (!input) { return; }
      var show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      var icon = button.querySelector('i');
      if (icon) { icon.className = show ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'; }
      var label = t(show ? 'reg.hidePassword' : 'reg.showPassword');
      button.setAttribute('aria-label', label);
      button.setAttribute('title', label);
    });
  });

  /* Téléversements (photo de profil & pièce d'identité) */
  function humanSize(bytes) {
    if (!bytes) { return ''; }
    if (bytes < 1024) { return bytes + ' o'; }
    if (bytes < 1024 * 1024) { return Math.round(bytes / 1024) + ' Ko'; }
    return (bytes / (1024 * 1024)).toFixed(1) + ' Mo';
  }

  function hideUpload(box) {
    if (!box) { return; }
    var drop = $('.upload-drop', box);
    var preview = $('.upload-preview', box);
    var thumbWrap = $('.upload-thumb-wrap', box);
    var thumb = $('.upload-thumb', box);
    if (drop) { drop.hidden = false; }
    if (preview) { preview.hidden = true; }
    if (thumb) { thumb.removeAttribute('src'); thumb.classList.remove('is-image'); }
    if (thumbWrap) { thumbWrap.classList.remove('has-image'); }
  }

  function showUpload(box, file, isImage) {
    if (!box) { return; }
    var drop = $('.upload-drop', box);
    var preview = $('.upload-preview', box);
    var thumbWrap = $('.upload-thumb-wrap', box);
    var thumb = $('.upload-thumb', box);
    var name = $('.upload-file-name', box);
    var meta = $('.upload-file-meta', box);

    if (drop) { drop.hidden = true; }
    if (preview) { preview.hidden = false; }
    if (name) { name.textContent = file.name; }
    if (meta) { meta.textContent = (isImage ? t('reg.image') : t('reg.pdf')) + ' · ' + humanSize(file.size); }

    if (thumb && isImage) {
      var reader = new FileReader();
      reader.onload = function (event) {
        thumb.src = String(event.target.result);
        thumb.classList.add('is-image');
        if (thumbWrap) { thumbWrap.classList.add('has-image'); }
      };
      reader.readAsDataURL(file);
    }
  }

  function bindUpload(inputId, type) {
    var input = document.getElementById(inputId);
    if (!input) { return; }
    var box = input.closest('.upload');
    var drop = box ? $('.upload-drop', box) : null;
    var remove = box ? $('[data-upload-remove]', box) : null;

    if (drop) { drop.addEventListener('click', function () { input.click(); }); }

    input.addEventListener('change', function () {
      var file = input.files && input.files[0];
      if (!file) { return; }

      var maxBytes = 2 * 1024 * 1024;
      var isImage = /^image\//.test(file.type);
      var isPdf = file.type === 'application/pdf';

      if (file.size > maxBytes) {
        input.value = '';
        toast(t('reg.uploadSize'));
        return;
      }
      if (type === 'photo' ? !isImage : (!isImage && !isPdf)) {
        input.value = '';
        toast(t('reg.uploadType'));
        return;
      }

      showUpload(box, file, isImage);
      toast(t(type === 'photo' ? 'reg.uploadPhotoDone' : 'reg.uploadDocDone'));
    });

    if (remove) {
      remove.addEventListener('click', function () {
        input.value = '';
        hideUpload(box);
        toast(t('reg.uploadRemoved'));
      });
    }
  }

  bindUpload('regPhoto', 'photo');
  bindUpload('regDoc', 'doc');

  /* Validation des champs */
  function setFieldError(inputId, messageKey) {
    var input = document.getElementById(inputId);
    var error = document.querySelector('[data-error-for="' + inputId + '"]');
    var field = input ? input.closest('.field') : null;
    if (field) {
      field.classList.toggle('has-error', !!messageKey);
      field.classList.toggle('is-valid', !messageKey);
    }
    if (error) {
      error.textContent = messageKey ? t(messageKey) : '';
      error.hidden = !messageKey;
    }
  }

  function clearFieldState(inputId) {
    if (!inputId) { return; }
    var input = document.getElementById(inputId);
    var error = document.querySelector('[data-error-for="' + inputId + '"]');
    var field = input ? input.closest('.field') : null;
    var consentWrap = input ? input.closest('.reg-consent') : null;
    if (field) { field.classList.remove('has-error', 'is-valid'); }
    if (consentWrap) { consentWrap.classList.remove('has-error'); }
    if (error) { error.hidden = true; error.textContent = ''; }
  }

  function validIvorianPhone(value) {
    return String(value).replace(/\D/g, '').length === 10;
  }

  function validateRegister() {
    var firstInvalid = null;
    var rules = [
      ['regName', function (v) { return v.trim().length >= 2; }, 'reg.errRequired'],
      ['regPhone', validIvorianPhone, 'reg.errPhone'],
      ['regCni', function (v) { return v.trim().length >= 5; }, 'reg.errRequired'],
      ['regCommune', function (v) { return !!v; }, 'reg.errRequired'],
      ['regQuartier', function (v) { return v.trim().length >= 2; }, 'reg.errRequired'],
      ['regLot', function (v) { return v.trim().length >= 1; }, 'reg.errRequired'],
      ['regIlot', function (v) { return v.trim().length >= 1; }, 'reg.errRequired'],
      ['regPassword', function (v) { return v.length >= 8; }, 'reg.errPassword']
    ];

    rules.forEach(function (rule) {
      var input = document.getElementById(rule[0]);
      if (!input) { return; }
      var valid = rule[1](input.value);
      setFieldError(rule[0], valid ? null : rule[2]);
      if (!valid && !firstInvalid) { firstInvalid = input; }
    });

    var consent = $('#regConsent');
    var consentError = document.querySelector('[data-error-for="regConsent"]');
    var consentWrap = consent ? consent.closest('.reg-consent') : null;
    if (consent && !consent.checked) {
      if (consentError) { consentError.textContent = t('reg.errConsent'); consentError.hidden = false; }
      if (consentWrap) { consentWrap.classList.add('has-error'); }
      if (!firstInvalid) { firstInvalid = consent; }
    } else if (consentError) {
      consentError.hidden = true;
      consentError.textContent = '';
      if (consentWrap) { consentWrap.classList.remove('has-error'); }
    }

    return firstInvalid;
  }

  if (registerForm) {
    registerForm.addEventListener('submit', async function (event) {
      event.preventDefault();
      var firstInvalid = validateRegister();
      if (firstInvalid) {
        if (firstInvalid.scrollIntoView) { firstInvalid.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
        firstInvalid.focus({ preventScroll: true });
        return;
      }

      // Collect form data for KYC submission
      var fullName = $('#regName').value || '';
      var phone = $('#regPhone').value || '';
      var idNumber = $('#regCni').value || '';
      var commune = $('#regCommune').value || '';
      var quartier = $('#regQuartier').value || '';
      var role = activeRegRole || 'locataire';

      // Read + compress uploaded images as small data URLs for localStorage demo.
      // TODO API PHP/MySQL: upload files to server storage and save URLs/IDs instead of base64.
      function readFileAsDataUrl(file) {
        return new Promise(function (resolve) {
          if (!file) { resolve(''); return; }
          var reader = new FileReader();
          reader.onload = function (e) { resolve((e && e.target && e.target.result) || ''); };
          reader.onerror = function () { resolve(''); };
          try { reader.readAsDataURL(file); } catch (err) { resolve(''); }
        });
      }

      function compressImageFile(file, maxDim, quality) {
        return new Promise(function (resolve) {
          if (!file) { resolve(''); return; }
          if (!/^image\//.test(file.type || '')) { resolve(''); return; }
          readFileAsDataUrl(file).then(function (dataUrl) {
            if (!dataUrl) { resolve(''); return; }
            var img = new Image();
            img.onload = function () {
              try {
                var w = img.width || 0;
                var h = img.height || 0;
                if (!w || !h) { resolve(dataUrl); return; }
                var scale = Math.min(1, (maxDim || 600) / Math.max(w, h));
                var cw = Math.max(1, Math.round(w * scale));
                var ch = Math.max(1, Math.round(h * scale));
                var canvas = document.createElement('canvas');
                canvas.width = cw;
                canvas.height = ch;
                var ctx = canvas.getContext('2d');
                if (!ctx) { resolve(dataUrl); return; }
                ctx.fillStyle = '#FFFFFF';
                ctx.fillRect(0, 0, cw, ch);
                ctx.drawImage(img, 0, 0, cw, ch);
                var out = canvas.toDataURL('image/jpeg', typeof quality === 'number' ? quality : 0.7);
                resolve(out || dataUrl);
              } catch (err) {
                resolve(dataUrl);
              }
            };
            img.onerror = function () { resolve(dataUrl); };
            img.src = dataUrl;
          });
        });
      }

      var docInput = document.getElementById('regDoc');
      var photoInput = document.getElementById('regPhoto');
      var docFile = docInput ? (docInput.files && docInput.files[0]) : null;
      var photoFile = photoInput ? (photoInput.files && photoInput.files[0]) : null;

      var idDocumentPreview = '';
      var selfiePreview = '';
      try { idDocumentPreview = await compressImageFile(docFile, 600, 0.7); } catch (e) { idDocumentPreview = ''; }
      try { selfiePreview = await compressImageFile(photoFile, 600, 0.7); } catch (e) { selfiePreview = ''; }

      var docType = '';
      if (docFile) { docType = /^image\//.test(docFile.type || '') ? 'document' : 'document'; }
      if (!docType && photoFile) { docType = 'selfie'; }

      // Create KYC submission object
      var now = new Date();
      var submission = {
        id: 'kyc-' + now.getTime(),
        userId: 'user-' + Date.now(),
        fullName: fullName,
        phone: phone,
        idDocument: idNumber,
        commune: commune,
        quartier: quartier,
        role: role,
        documentType: docType || (docFile ? 'document' : ''),
        // Previews (compressed data URLs for demo/localStorage only).
        idDocumentPreview: idDocumentPreview || '',
        selfiePreview: selfiePreview || '',
        // Backward-compatible aliases.
        idDocumentUrl: idDocumentPreview || '',
        selfieUrl: selfiePreview || '',
        documentUrl: idDocumentPreview || '',
        status: 'pending',
        submittedAt: now.toISOString(),
        verifiedAt: null,
        verifiedBy: null,
        rejectionReason: null
      };

      // Save to localStorage (frontend demo). TODO API PHP/MySQL: POST /api/kyc/submissions.
      var key = 'immo_kyc_submissions';
      try {
        var existing = null;
        try { existing = window.localStorage.getItem(key); } catch (e) {}
        var submissions = existing ? JSON.parse(existing) : [];
        if (!Array.isArray(submissions)) { submissions = []; }
        submissions.push(submission);
        try {
          window.localStorage.setItem(key, JSON.stringify(submissions));
        } catch (storageErr) {
          // Storage full: keep the submission without heavy previews so the flow still works.
          submission.idDocumentPreview = '';
          submission.selfiePreview = '';
          submission.idDocumentUrl = '';
          submission.selfieUrl = '';
          submission.documentUrl = '';
          try { window.localStorage.setItem(key, JSON.stringify(submissions)); } catch (e2) {}
        }
      } catch (e) {
        // Never block the UI if localStorage is unavailable.
      }

      // Show KYC Status Card inside the Sign up panel (hide form, show pending card).
      showKYCStatusCard(submission);

      // Scroll inscription panel / sheet to top so the status card is immediately visible.
      var inscriptionPanel = document.querySelector('.view-panel[data-view="inscription"]');
      if (inscriptionPanel) { inscriptionPanel.scrollTop = 0; }
      if (viewSheet) { viewSheet.scrollTop = 0; }

      // Show success toast
      toast(t('reg.success', { role: t(regRoleLabels[activeRegRole]) }));
    });

    $$('input, select', registerForm).forEach(function (field) {
      field.addEventListener('input', function () { clearFieldState(field.id); });
      field.addEventListener('change', function () { clearFieldState(field.id); });
    });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var phone = $('#loginPhone');
      var pass = $('#loginPassword');
      var firstInvalid = null;

      if (phone) {
        var phoneOk = validIvorianPhone(phone.value);
        setFieldError('loginPhone', phoneOk ? null : 'reg.errPhone');
        if (!phoneOk) { firstInvalid = phone; }
      }
      if (pass) {
        var passOk = pass.value.length >= 8;
        setFieldError('loginPassword', passOk ? null : 'reg.errPassword');
        if (!passOk && !firstInvalid) { firstInvalid = pass; }
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }
      toast(t('reg.loginSuccess'));
    });

    $$('input', loginForm).forEach(function (field) {
      field.addEventListener('input', function () { clearFieldState(field.id); });
    });
  }

  setRegRole('bailleur');
  setAuthMode('register');

  /* ============================================================
     13. GESTION DES BIENS & DES UNITÉS
     Grille de biens (vue « Gestion ») + modales « Gérer les unités »
     et « Ajouter un bien ». Les biens ajoutés sont conservés dans
     localStorage (clé immo-managed-properties) comme les messages.
     ============================================================ */
  var MANAGED_KEY = 'immo-managed-properties';
  var pendingPhotoData = '';

  function readManagedBase() {
    var node = document.getElementById('managedData');
    if (!node) { return []; }
    try {
      var parsed = JSON.parse(node.textContent || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function loadManagedExtra() {
    var raw = store.get(MANAGED_KEY);
    if (!raw) { return []; }
    try {
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  var managedBase = readManagedBase();
  var managedExtra = loadManagedExtra();
  var MANAGED = managedBase.concat(managedExtra);
  var MANAGED_BY_ID = {};
  var managedBaseIds = {};

  MANAGED.forEach(function (property) { MANAGED_BY_ID[property.id] = property; });
  managedBase.forEach(function (property) { managedBaseIds[property.id] = true; });

  function saveManagedExtra() {
    store.set(MANAGED_KEY, JSON.stringify(managedExtra));
  }

  function managedUnits(property) {
    return (property && Array.isArray(property.units)) ? property.units : [];
  }

  function managedMinRent(property) {
    var units = managedUnits(property);
    if (!units.length) { return 0; }
    var min = null;
    units.forEach(function (unit) {
      var rent = parseInt(unit.rent, 10) || 0;
      if (min === null || rent < min) { min = rent; }
    });
    return min || 0;
  }

  function formatFcfa(amount) {
    var value = Math.round(Number(amount) || 0);
    return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' FCFA';
  }

  function typeIcon(type) {
    var map = { villa: 'house-chimney', duplex: 'house', building: 'building', commercial: 'store' };
    return map[type] || 'building';
  }

  function unitKindIcon(kind) {
    var map = {
      apartment: 'door-closed', shop: 'store', room: 'bed', office: 'briefcase',
      villa: 'house-chimney', duplex: 'house', warehouse: 'warehouse'
    };
    return map[kind] || 'door-closed';
  }

  function managedStatusClass(status) {
    if (status === 'occupied') { return 'badge-slate'; }
    if (status === 'sale') { return 'badge-orange'; }
    return 'badge-green';
  }

  function unitStatusClass(status) {
    if (status === 'occupied') { return 'is-occupied'; }
    if (status === 'reserved') { return 'is-reserved'; }
    return 'is-vacant';
  }

  function managedUnitsLabel(count) {
    return count === 1 ? t('manage.unitOne') : t('manage.units', { count: count });
  }

  function renderManagedCardHtml(property) {
    var units = managedUnits(property);
    var status = property.status || 'rent';
    var type = property.type || 'building';
    var icon = typeIcon(type);
    var minRent = managedMinRent(property);
    var rentLabel = minRent > 0 ? t('manage.rentFrom', { price: formatFcfa(minRent) }) : t('manage.noRent');
    var media = '<div class="manage-media ' + escapeHtml(property.photo || '') + '">' +
      '<span class="manage-fallback" aria-hidden="true"><i class="fa-solid fa-' + icon + '"></i></span>' +
      (property.image ? '<img src="' + escapeHtml(property.image) + '" alt="' + escapeHtml(property.name) +
        '" loading="lazy" decoding="async" onerror="this.style.display=\'none\'">' : '') +
      '<span class="badge ' + managedStatusClass(status) + '">' + escapeHtml(t('status.' + status)) + '</span>' +
    '</div>';

    return '<article class="manage-card" data-prop-id="' + escapeHtml(property.id) + '" data-extra="1">' +
      media +
      '<div class="manage-body">' +
        '<h3 class="manage-title">' + escapeHtml(property.name || '') + '</h3>' +
        '<p class="manage-loc"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> ' +
          escapeHtml(property.commune || '') + ' · ' + escapeHtml(property.quartier || '') + '</p>' +
        '<div class="manage-tags">' +
          '<span class="manage-tag"><i class="fa-solid fa-' + icon + '" aria-hidden="true"></i>' +
            ' <span>' + escapeHtml(t('type.' + type)) + '</span></span>' +
          '<span class="manage-tag"><i class="fa-solid fa-door-open" aria-hidden="true"></i>' +
            ' <span class="manage-units-count" data-count="' + units.length + '"></span></span>' +
        '</div>' +
        '<p class="manage-rent" data-rent="' + minRent + '">' + escapeHtml(rentLabel) + '</p>' +
        '<button type="button" class="btn btn-orange btn-block manage-cta" data-manage-units="' +
          escapeHtml(property.id) + '">' +
          '<i class="fa-solid fa-list-check" aria-hidden="true"></i>' +
          ' <span>' + escapeHtml(t('manage.manageUnits')) + '</span>' +
        '</button>' +
      '</div>' +
    '</article>';
  }

  /* (Re)construit les cartes des biens ajoutés (préfixées en tête de grille). */
  function mountExtraCards() {
    var grid = $('#manageGrid');
    if (!grid) { return; }
    $$('.manage-card[data-extra="1"]', grid).forEach(function (card) { card.remove(); });
    managedExtra.slice().reverse().forEach(function (property) {
      var holder = document.createElement('div');
      holder.innerHTML = renderManagedCardHtml(property);
      var card = holder.firstElementChild;
      if (card) { grid.insertBefore(card, grid.firstChild); }
    });
  }

  /* Réapplique les textes traduits (nombre d'unités, loyer) sur toutes les cartes. */
  function refreshManageTexts() {
    mountExtraCards();
    $$('.manage-card').forEach(function (card) {
      var property = MANAGED_BY_ID[card.getAttribute('data-prop-id')];
      var countEl = $('.manage-units-count', card);
      var rentEl = $('.manage-rent', card);

      if (countEl) {
        var count = parseInt(countEl.getAttribute('data-count'), 10);
        if (isNaN(count)) { count = managedUnits(property).length; }
        countEl.textContent = managedUnitsLabel(count);
      }
      if (rentEl) {
        var rent = parseInt(rentEl.getAttribute('data-rent'), 10);
        if (isNaN(rent)) { rent = managedMinRent(property); }
        rentEl.textContent = rent > 0 ? t('manage.rentFrom', { price: formatFcfa(rent) }) : t('manage.noRent');
      }
    });
    updateManageSummary();
    refreshManageEmpty();
  }

  function updateManageSummary() {
    var summary = $('#manageSummary');
    if (!summary) { return; }
    var unitTotal = 0;
    var vacant = 0;
    MANAGED.forEach(function (property) {
      managedUnits(property).forEach(function (unit) {
        unitTotal += 1;
        if (unit.status === 'vacant') { vacant += 1; }
      });
    });
    summary.textContent = t('manage.summary', {
      properties: MANAGED.length,
      units: unitTotal,
      vacant: vacant
    });
  }

  function refreshManageEmpty() {
    var grid = $('#manageGrid');
    var empty = $('#manageEmpty');
    if (!grid || !empty) { return; }
    var hasAny = MANAGED.length > 0;
    empty.hidden = hasAny;
    grid.hidden = !hasAny;
  }

  /* ---------- Modale « Gérer les unités » ---------- */
  function manageUnitsModal(id) {
    var property = MANAGED_BY_ID[id];
    if (!property) { return; }

    var units = managedUnits(property);
    var occupied = 0;
    var reserved = 0;
    var vacant = 0;
    var revenue = 0;
    var potential = 0;

    var rows = units.map(function (unit) {
      var rent = parseInt(unit.rent, 10) || 0;
      var status = unit.status || 'vacant';
      potential += rent;
      if (status === 'occupied') { occupied += 1; revenue += rent; }
      else if (status === 'reserved') { reserved += 1; }
      else { vacant += 1; }

      return '<li class="unit-row">' +
        '<span class="unit-icon" aria-hidden="true"><i class="fa-solid fa-' + unitKindIcon(unit.kind) + '"></i></span>' +
        '<div class="unit-main">' +
          '<strong>' + escapeHtml(unit.name || '') + '</strong>' +
          '<span>' + escapeHtml(t('unit.kind.' + (unit.kind || 'apartment'))) + '</span>' +
        '</div>' +
        '<span class="unit-price">' + escapeHtml(formatFcfa(rent)) + '</span>' +
        '<span class="status-chip ' + unitStatusClass(status) + '">' + escapeHtml(t('unit.' + status)) + '</span>' +
      '</li>';
    }).join('');

    var occupancy = units.length ? Math.round((occupied / units.length) * 100) : 0;
    var listHtml = rows
      ? '<li class="unit-list-head"><span></span><span>' + escapeHtml(t('manage.colUnit')) + '</span>' +
          '<span>' + escapeHtml(t('manage.colRent')) + '</span><span>' + escapeHtml(t('manage.colStatus')) + '</span></li>' + rows
      : '<li class="manage-empty-inline">' + escapeHtml(t('manage.noUnits')) + '</li>';

    var html =
      '<div class="unit-summary">' +
        '<div class="unit-stat"><strong>' + units.length + '</strong><span>' + escapeHtml(t('manage.unitsShort')) + '</span></div>' +
        '<div class="unit-stat is-occupied"><strong>' + occupied + '</strong><span>' + escapeHtml(t('unit.occupied')) + '</span></div>' +
        '<div class="unit-stat is-vacant"><strong>' + vacant + '</strong><span>' + escapeHtml(t('unit.vacant')) + '</span></div>' +
        '<div class="unit-stat is-reserved"><strong>' + reserved + '</strong><span>' + escapeHtml(t('unit.reserved')) + '</span></div>' +
      '</div>' +
      '<div class="unit-revenue">' +
        '<div><span>' + escapeHtml(t('manage.revenue')) + '</span><strong>' + escapeHtml(formatFcfa(revenue)) + '</strong></div>' +
        '<div><span>' + escapeHtml(t('manage.potential')) + '</span><strong>' + escapeHtml(formatFcfa(potential)) + '</strong></div>' +
        '<div><span>' + escapeHtml(t('manage.occupancy')) + '</span><strong>' + occupancy + ' %</strong></div>' +
      '</div>' +
      '<ul class="unit-list">' + listHtml + '</ul>' +
      '<div class="modal-actions">' +
        '<button type="button" class="btn btn-ghost" data-close-modal>' + escapeHtml(t('manage.close')) + '</button>' +
      '</div>';

    openModal(t('manage.unitsTitle'), property.name + ' · ' + (property.commune || ''), html);
  }

  /* ---------- Modale « Ajouter un bien » ---------- */
  function bindModalUpload() {
    var input = document.getElementById('addPhoto');
    if (!input) { return; }
    var box = input.closest('.upload');
    var drop = box ? $('.upload-drop', box) : null;
    var remove = box ? $('[data-upload-remove]', box) : null;

    if (drop) { drop.addEventListener('click', function () { input.click(); }); }

    input.addEventListener('change', function () {
      var file = input.files && input.files[0];
      if (!file) { return; }
      if (!/^image\//.test(file.type)) { input.value = ''; toast(t('reg.uploadType')); return; }
      if (file.size > 2 * 1024 * 1024) { input.value = ''; toast(t('reg.uploadSize')); return; }

      showUpload(box, file, true);
      toast(t('reg.uploadPhotoDone'));

      var reader = new FileReader();
      reader.onload = function (event) {
        var data = String(event.target.result);
        pendingPhotoData = data.length < 300000 ? data : '';
      };
      reader.readAsDataURL(file);
    });

    if (remove) {
      remove.addEventListener('click', function () {
        input.value = '';
        pendingPhotoData = '';
        hideUpload(box);
        toast(t('reg.uploadRemoved'));
      });
    }
  }

  function bindAddPropertyForm() {
    var form = $('#addPropertyForm');
    if (!form) { return; }

    ['addName', 'addType', 'addCommune'].forEach(function (fieldId) {
      var field = document.getElementById(fieldId);
      if (!field) { return; }
      var clear = function () { clearFieldState(fieldId); };
      field.addEventListener('input', clear);
      field.addEventListener('change', clear);
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var nameEl = $('#addName');
      var typeEl = $('#addType');
      var communeEl = $('#addCommune');
      var name = nameEl ? nameEl.value.trim() : '';
      var type = typeEl ? typeEl.value : '';
      var commune = communeEl ? communeEl.value : '';

      var firstInvalid = null;
      if (!name) { setFieldError('addName', 'add.errName'); firstInvalid = nameEl; }
      if (!type) { setFieldError('addType', 'add.errType'); if (!firstInvalid) { firstInvalid = typeEl; } }
      if (!commune) { setFieldError('addCommune', 'add.errCommune'); if (!firstInvalid) { firstInvalid = communeEl; } }
      if (firstInvalid) { firstInvalid.focus(); return; }

      var statusEl = $('#addStatus');
      var property = {
        id: 'p-' + Date.now(),
        name: name,
        type: type,
        commune: commune,
        quartier: ($('#addQuartier') || {}).value ? $('#addQuartier').value.trim() : '',
        address: ($('#addAddress') || {}).value ? $('#addAddress').value.trim() : '',
        description: ($('#addDescription') || {}).value ? $('#addDescription').value.trim() : '',
        status: statusEl ? statusEl.value : 'rent',
        photo: 'ph-' + (1 + (MANAGED.length % 6)),
        image: pendingPhotoData || '',
        units: []
      };

      managedExtra.unshift(property);
      saveManagedExtra();
      MANAGED.push(property);
      MANAGED_BY_ID[property.id] = property;

      pendingPhotoData = '';
      refreshManageTexts();
      closeModal();
      toast(t('toast.propertyAdded', { name: name }));
    });
  }

  function addPropertyModal() {
    var communes = (CITY_COMMUNES && CITY_COMMUNES['Abidjan']) ? CITY_COMMUNES['Abidjan'] : [];
    var communeOptions = communes.map(function (item) {
      return '<option value="' + escapeHtml(item) + '">' + escapeHtml(item) + '</option>';
    }).join('');

    var html =
      '<form class="stack" id="addPropertyForm">' +
        '<label class="field">' +
          '<span>' + escapeHtml(t('add.name')) + '</span>' +
          '<input type="text" id="addName" autocomplete="off" placeholder="' + escapeHtml(t('add.namePh')) + '">' +
          '<em class="field-error" data-error-for="addName" hidden></em>' +
        '</label>' +
        '<div class="add-grid">' +
          '<label class="field">' +
            '<span>' + escapeHtml(t('add.type')) + '</span>' +
            '<select id="addType">' +
              '<option value="">' + escapeHtml(t('add.typePh')) + '</option>' +
              '<option value="villa">' + escapeHtml(t('type.villa')) + '</option>' +
              '<option value="duplex">' + escapeHtml(t('type.duplex')) + '</option>' +
              '<option value="building">' + escapeHtml(t('type.building')) + '</option>' +
              '<option value="commercial">' + escapeHtml(t('type.commercial')) + '</option>' +
            '</select>' +
            '<em class="field-error" data-error-for="addType" hidden></em>' +
          '</label>' +
          '<label class="field">' +
            '<span>' + escapeHtml(t('add.status')) + '</span>' +
            '<select id="addStatus">' +
              '<option value="rent">' + escapeHtml(t('status.rent')) + '</option>' +
              '<option value="sale">' + escapeHtml(t('status.sale')) + '</option>' +
              '<option value="occupied">' + escapeHtml(t('status.occupied')) + '</option>' +
            '</select>' +
          '</label>' +
          '<label class="field">' +
            '<span>' + escapeHtml(t('add.commune')) + '</span>' +
            '<select id="addCommune">' +
              '<option value="">' + escapeHtml(t('add.communePh')) + '</option>' + communeOptions +
            '</select>' +
            '<em class="field-error" data-error-for="addCommune" hidden></em>' +
          '</label>' +
          '<label class="field">' +
            '<span>' + escapeHtml(t('add.quartier')) + '</span>' +
            '<input type="text" id="addQuartier" autocomplete="off" placeholder="' + escapeHtml(t('add.quartierPh')) + '">' +
          '</label>' +
        '</div>' +
        '<label class="field">' +
          '<span>' + escapeHtml(t('add.address')) + '</span>' +
          '<input type="text" id="addAddress" autocomplete="off" placeholder="' + escapeHtml(t('add.addressPh')) + '">' +
        '</label>' +
        '<label class="field">' +
          '<span>' + escapeHtml(t('add.description')) + '</span>' +
          '<textarea id="addDescription" rows="3" placeholder="' + escapeHtml(t('add.descriptionPh')) + '"></textarea>' +
        '</label>' +
        '<div class="upload" data-upload="photo">' +
          '<input type="file" class="upload-input" id="addPhoto" accept="image/png,image/jpeg,image/webp" hidden>' +
          '<button type="button" class="upload-drop" data-upload-trigger="addPhoto">' +
            '<span class="upload-icon" aria-hidden="true"><i class="fa-solid fa-image"></i></span>' +
            '<span class="upload-text"><strong>' + escapeHtml(t('add.photo')) + '</strong>' +
              '<small>' + escapeHtml(t('add.photoHint')) + '</small></span>' +
            '<span class="upload-cta">' + escapeHtml(t('reg.choose')) + '</span>' +
          '</button>' +
          '<div class="upload-preview" hidden>' +
            '<span class="upload-thumb-wrap"><img class="upload-thumb" alt=""></span>' +
            '<span class="upload-file"><strong class="upload-file-name"></strong>' +
              '<small class="upload-file-meta"></small></span>' +
            '<button type="button" class="upload-remove" data-upload-remove title="' + escapeHtml(t('reg.remove')) +
              '" aria-label="' + escapeHtml(t('reg.remove')) + '"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>' +
          '</div>' +
        '</div>' +
        '<div class="modal-actions">' +
          '<button type="button" class="btn btn-ghost" data-close-modal>' + escapeHtml(t('add.cancel')) + '</button>' +
          '<button type="submit" class="btn btn-orange">' + escapeHtml(t('add.submit')) + '</button>' +
        '</div>' +
      '</form>';

    pendingPhotoData = '';
    openModal(t('add.title'), t('add.sub'), html);
    bindModalUpload();
    bindAddPropertyForm();
  }

  /* Actions déléguées (cartes présentes au chargement et ajoutées ensuite). */
  document.addEventListener('click', function (event) {
    var addTrigger = event.target.closest('[data-open-add-property]');
    if (addTrigger) { addPropertyModal(); return; }

    var manageTrigger = event.target.closest('[data-manage-units]');
    if (manageTrigger) { manageUnitsModal(manageTrigger.getAttribute('data-manage-units')); }
  });

  /* ============================================================
     13bis. VUES INTERACTIVES
     Messagerie (fil de discussion) · Boutique (boost) · Paiement
     (portefeuille, Mobile Money, carte) · annonces (j'aime,
     commentaires) · locataires. Données conservées dans
     localStorage pour la démonstration.
     ============================================================ */
  var WALLET_KEY = 'immo-wallet';
  var PAYMETHODS_KEY = 'immo-pay-methods';
  var CARD_KEY = 'immo-card';
  var COMMENTS_KEY = 'immo-comments';
  var LIKES_KEY = 'immo-likes';
  var TENANTS_KEY = 'immo-tenants';
  var CHATS_KEY = 'immo-chats';
  // Historique des transactions (front uniquement) ; plus tard : webhooks
  // passerelle paiement + grand livre PHP/MySQL /immo_transactions.
  var TXN_KEY = 'immo_transactions';
  var DEFAULT_WALLET = 25000;

  /* Libellé de démonstration bilingue (repli sur le français). */
  function tx(fr, en) {
    return currentLang === 'en' ? en : fr;
  }

  function readJson(key, fallback) {
    var raw = store.get(key);
    if (!raw) { return fallback; }
    try {
      var parsed = JSON.parse(raw);
      return (parsed === null || parsed === undefined) ? fallback : parsed;
    } catch (error) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    store.set(key, JSON.stringify(value));
  }

  function digitsOnly(value) {
    return String(value).replace(/\D/g, '');
  }

  function phoneFieldHtml(inputId, placeholder) {
    return '<span class="phone-field">' +
      '<span class="phone-prefix">+225</span>' +
      '<input type="tel" id="' + inputId + '" inputmode="numeric" maxlength="10" autocomplete="tel-national" placeholder="' +
        escapeHtml(placeholder) + '">' +
    '</span>';
  }

  /* ---------- Portefeuille & moyens de paiement ---------- */
  function loadWallet() {
    var value = parseInt(store.get(WALLET_KEY), 10);
    return isNaN(value) ? DEFAULT_WALLET : value;
  }

  function loadPayMethods() {
    var methods = readJson(PAYMETHODS_KEY, {});
    return (methods && typeof methods === 'object') ? methods : {};
  }

  function refreshPayment() {
    var balanceEl = $('#walletBalance');
    if (balanceEl) { balanceEl.textContent = formatFcfa(loadWallet()); }

    var methods = loadPayMethods();
    ['mtn', 'wave'].forEach(function (key) {
      var chip = document.querySelector('[data-pay-chip="' + key + '"]');
      var button = document.querySelector('[data-pay-connect="' + key + '"]');
      var connected = !!methods[key];
      if (chip) { chip.hidden = !connected; }
      if (button) {
        button.textContent = connected ? t('pay.disconnect') : t('pay.connect');
        button.classList.toggle('btn-orange', connected);
        button.classList.toggle('btn-ghost', !connected);
      }
    });

    refreshCardRow();
    refreshTransferUi();
  }

  function refreshCardRow() {
    var note = $('#cardRowNote');
    if (!note) { return; }
    var savedCard = readJson(CARD_KEY, null);
    if (savedCard && savedCard.last4) {
      note.textContent = t('card.rowNote', { last4: savedCard.last4, expiry: savedCard.expiry || '' });
      note.setAttribute('data-card-saved', '1');
    } else {
      note.textContent = t('pay.cardNote');
      note.removeAttribute('data-card-saved');
    }
  }

  function connectMethodModal(key) {
    var name = t('pay.method.' + key);
    openModal(
      t('pay.connectTitle', { method: name }),
      t('pay.connectSub', { method: name }),
      '<form class="stack" id="connectForm">' +
        '<label class="field">' +
          '<span>' + escapeHtml(t('pay.phone')) + '</span>' +
          phoneFieldHtml('connectPhone', '07 00 00 00 00') +
          '<em class="field-error" data-error-for="connectPhone" hidden></em>' +
        '</label>' +
        '<p class="hint">' + escapeHtml(t('pay.connectHint')) + '</p>' +
        '<div class="modal-actions">' +
          '<button type="button" class="btn btn-ghost" data-close-modal>' + escapeHtml(t('modal.cancel')) + '</button>' +
          '<button type="submit" class="btn btn-orange">' + escapeHtml(t('pay.connectConfirm')) + '</button>' +
        '</div>' +
      '</form>'
    );

    var input = $('#connectPhone');
    if (input) { input.focus(); }
    var form = $('#connectForm');
    if (!form) { return; }
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!validIvorianPhone(input ? input.value : '')) {
        setFieldError('connectPhone', 'pay.errPhone');
        if (input) { input.focus(); }
        return;
      }
      var methods = loadPayMethods();
      methods[key] = '+225 ' + String(input.value).trim();
      writeJson(PAYMETHODS_KEY, methods);
      refreshPayment();
      closeModal();
      toast(t('pay.connectedToast', { method: name }));
    });
  }

  function togglePayMethod(key) {
    var methods = loadPayMethods();
    if (methods[key]) {
      delete methods[key];
      writeJson(PAYMETHODS_KEY, methods);
      refreshPayment();
      toast(t('pay.disconnectedToast', { method: t('pay.method.' + key) }));
      return;
    }
    connectMethodModal(key);
  }

  /* ---------- Carte bancaire ---------- */
  function cardModal() {
    var existing = readJson(CARD_KEY, null);
    openModal(
      t('card.title'),
      t('card.sub'),
      '<form class="stack" id="cardForm">' +
        '<label class="field">' +
          '<span>' + escapeHtml(t('card.holder')) + '</span>' +
          '<input type="text" id="cardHolder" autocomplete="cc-name" placeholder="' + escapeHtml(t('card.holderPh')) + '">' +
          '<em class="field-error" data-error-for="cardHolder" hidden></em>' +
        '</label>' +
        '<label class="field">' +
          '<span>' + escapeHtml(t('card.number')) + '</span>' +
          '<input type="text" id="cardNumber" inputmode="numeric" autocomplete="cc-number" maxlength="19" placeholder="' + escapeHtml(t('card.numberPh')) + '">' +
          '<em class="field-error" data-error-for="cardNumber" hidden></em>' +
        '</label>' +
        '<div class="add-grid">' +
          '<label class="field">' +
            '<span>' + escapeHtml(t('card.expiry')) + '</span>' +
            '<input type="text" id="cardExpiry" inputmode="numeric" autocomplete="cc-exp" maxlength="5" placeholder="' + escapeHtml(t('card.expiryPh')) + '">' +
            '<em class="field-error" data-error-for="cardExpiry" hidden></em>' +
          '</label>' +
          '<label class="field">' +
            '<span>' + escapeHtml(t('card.cvv')) + '</span>' +
            '<input type="text" id="cardCvv" inputmode="numeric" autocomplete="cc-csc" maxlength="4" placeholder="' + escapeHtml(t('card.cvvPh')) + '">' +
            '<em class="field-error" data-error-for="cardCvv" hidden></em>' +
          '</label>' +
        '</div>' +
        '<div class="modal-actions">' +
          '<button type="button" class="btn btn-ghost" data-close-modal>' + escapeHtml(t('modal.cancel')) + '</button>' +
          '<button type="submit" class="btn btn-orange">' + escapeHtml(t('card.submit')) + '</button>' +
        '</div>' +
      '</form>'
    );

    var holder = $('#cardHolder');
    var number = $('#cardNumber');
    var expiry = $('#cardExpiry');
    var cvv = $('#cardCvv');

    if (holder && existing && existing.holder) { holder.value = existing.holder; }

    if (holder) { holder.addEventListener('input', function () { clearFieldState('cardHolder'); }); }
    if (number) {
      number.addEventListener('input', function () {
        var digits = digitsOnly(number.value).slice(0, 16);
        number.value = digits.replace(/(.{4})/g, '$1 ').trim();
        clearFieldState('cardNumber');
      });
    }
    if (expiry) {
      expiry.addEventListener('input', function () {
        var digits = digitsOnly(expiry.value).slice(0, 4);
        expiry.value = digits.length > 2 ? digits.slice(0, 2) + '/' + digits.slice(2) : digits;
        clearFieldState('cardExpiry');
      });
    }
    if (cvv) {
      cvv.addEventListener('input', function () {
        cvv.value = digitsOnly(cvv.value).slice(0, 4);
        clearFieldState('cardCvv');
      });
    }

    var form = $('#cardForm');
    if (!form) { return; }
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var holderValue = holder ? holder.value.trim() : '';
      var numberValue = digitsOnly(number ? number.value : '');
      var expiryValue = expiry ? expiry.value.trim() : '';
      var cvvValue = digitsOnly(cvv ? cvv.value : '');

      var firstInvalid = null;
      if (holderValue.length < 2) { setFieldError('cardHolder', 'card.errHolder'); firstInvalid = holder; }
      if (numberValue.length !== 16) { setFieldError('cardNumber', 'card.errNumber'); if (!firstInvalid) { firstInvalid = number; } }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiryValue)) { setFieldError('cardExpiry', 'card.errExpiry'); if (!firstInvalid) { firstInvalid = expiry; } }
      if (!/^\d{3,4}$/.test(cvvValue)) { setFieldError('cardCvv', 'card.errCvv'); if (!firstInvalid) { firstInvalid = cvv; } }
      if (firstInvalid) { firstInvalid.focus(); return; }

      writeJson(CARD_KEY, { holder: holderValue, last4: numberValue.slice(-4), expiry: expiryValue });
      refreshCardRow();
      closeModal();
      toast(t('card.saved'));
    });
  }

  /* ---------- Choix d'un moyen de paiement ---------- */
  function methodButtonsHtml(prefix, methods, selected) {
    return '<div class="pay-choice" data-methods="' + prefix + '">' +
      methods.map(function (method) {
        return '<button type="button" class="pay-choice-btn' + (method.value === selected ? ' is-selected' : '') +
          '" data-method="' + escapeHtml(method.value) + '">' +
          '<span class="pr-icon ' + method.cls + '" aria-hidden="true"><i class="fa-solid fa-' + method.icon + '"></i></span>' +
          '<span class="pay-choice-main"><strong>' + escapeHtml(method.label) + '</strong>' +
            (method.note ? '<span>' + escapeHtml(method.note) + '</span>' : '') + '</span>' +
          '<i class="fa-solid fa-circle-check pay-choice-check" aria-hidden="true"></i>' +
        '</button>';
      }).join('') +
    '</div>';
  }

  function bindMethodChoice(prefix, onSelect) {
    var container = document.querySelector('[data-methods="' + prefix + '"]');
    if (!container) { return; }
    $$('.pay-choice-btn', container).forEach(function (button) {
      button.addEventListener('click', function () {
        $$('.pay-choice-btn', container).forEach(function (other) { other.classList.remove('is-selected'); });
        button.classList.add('is-selected');
        onSelect(button.getAttribute('data-method'));
      });
    });
  }

  /* ---------- Paiement : recharger le portefeuille ---------- */
  function walletTopupMethods() {
    return [
      { value: 'orange', label: t('pay.method.orange'), note: t('pay.mainAccount'), icon: 'mobile-screen-button', cls: 'pay-orange' },
      { value: 'mtn', label: t('pay.method.mtn'), note: t('pay.mtnNote'), icon: 'mobile-screen-button', cls: 'pay-mtn' },
      { value: 'wave', label: t('pay.method.wave'), note: t('pay.waveNote'), icon: 'wave-square', cls: 'pay-wave' }
    ];
  }

  function walletTopupModal() {
    var amounts = [5000, 15000, 25000, 50000];
    var selectedAmount = 0;
    var selectedMethod = '';

    openModal(
      t('wallet.title'),
      t('wallet.sub'),
      '<form class="stack" id="walletForm">' +
        '<div class="wallet-current"><i class="fa-solid fa-wallet" aria-hidden="true"></i> ' +
          escapeHtml(t('wallet.current', { amount: formatFcfa(loadWallet()) })) + '</div>' +
        '<div class="field-label">' + escapeHtml(t('wallet.amount')) + '</div>' +
        '<div class="amount-grid" id="amountGrid">' +
          amounts.map(function (amount) {
            return '<button type="button" class="amount-btn" data-amount="' + amount + '">' + escapeHtml(formatFcfa(amount)) + '</button>';
          }).join('') +
        '</div>' +
        '<label class="field">' +
          '<span>' + escapeHtml(t('wallet.custom')) + '</span>' +
          '<input type="text" id="walletCustom" inputmode="numeric" placeholder="' + escapeHtml(t('wallet.customPh')) + '">' +
        '</label>' +
        '<em class="field-error" data-error-for="walletAmount" hidden></em>' +
        '<div class="field-label">' + escapeHtml(t('wallet.method')) + '</div>' +
        methodButtonsHtml('wallet', walletTopupMethods(), '') +
        '<em class="field-error" data-error-for="walletMethods" hidden></em>' +
        '<div class="modal-actions">' +
          '<button type="button" class="btn btn-ghost" data-close-modal>' + escapeHtml(t('modal.cancel')) + '</button>' +
          '<button type="submit" class="btn btn-orange">' + escapeHtml(t('wallet.submit')) + '</button>' +
        '</div>' +
      '</form>'
    );

    var custom = $('#walletCustom');
    $$('#amountGrid .amount-btn').forEach(function (button) {
      button.addEventListener('click', function () {
        $$('#amountGrid .amount-btn').forEach(function (other) { other.classList.remove('is-selected'); });
        button.classList.add('is-selected');
        selectedAmount = parseInt(button.getAttribute('data-amount'), 10) || 0;
        if (custom) { custom.value = ''; }
        clearFieldState('walletAmount');
      });
    });
    if (custom) {
      custom.addEventListener('input', function () {
        custom.value = custom.value.replace(/[^\d\s]/g, '');
        selectedAmount = parseInt(digitsOnly(custom.value), 10) || 0;
        $$('#amountGrid .amount-btn').forEach(function (other) { other.classList.remove('is-selected'); });
        clearFieldState('walletAmount');
      });
    }
    bindMethodChoice('wallet', function (value) {
      selectedMethod = value;
      clearFieldState('walletMethods');
    });

    var form = $('#walletForm');
    if (!form) { return; }
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var firstInvalid = null;
      if (!(selectedAmount > 0)) { setFieldError('walletAmount', 'wallet.errAmount'); firstInvalid = custom; }
      if (!selectedMethod) { setFieldError('walletMethods', 'wallet.errMethod'); }
      if (firstInvalid) { firstInvalid.focus(); return; }
      if (!selectedMethod) { return; }

      store.set(WALLET_KEY, String(loadWallet() + selectedAmount));
      // Journalise la recharge (front uniquement) ; plus tard webhook passerelle + API PHP/MySQL.
      var topupList = loadTransactions();
      topupList.unshift({
        id: txnId(),
        type: 'topup',
        counterparty: 'IMMO-WORLD Wallet',
        counterpartyType: 'business',
        counterpartyDetail: selectedMethod ? t('pay.method.' + selectedMethod) : '',
        method: selectedMethod || 'wallet',
        amount: selectedAmount,
        fee: 0,
        total: selectedAmount,
        note: t('txn.type.topup'),
        status: 'completed',
        date: txnNowIso()
      });
      saveTransactions(topupList);
      refreshPayment();
      renderTransactions();
      closeModal();
      toast(t('wallet.success', { amount: formatFcfa(selectedAmount) }));
    });
  }

  /* ---------- Transferts P2P / B2B & historique (front uniquement) ---------- */
  // TODO API PHP/MySQL : remplacer localStorage par un grand livre serveur,
  // des webhooks passerelle (Orange Money / MTN / Wave / carte) et une
  // vérification OTP/PIN côté backend. Ne jamais faire confiance au solde client.
  var TRANSFER_FEE_RATE = 0.01; // 1 % simulé pour mobile money / carte (portefeuille = 0)
  var transferState = {
    type: 'p2p',
    method: 'wallet',
    filter: 'all',
    pending: null
  };

  var TRANSFER_BUSINESSES = [
    { id: 'agence-ivoire-immo', name: 'Agence Ivoire Immo', detail: 'IMMO-BIZ-1001', type: 'business', categoryKey: 'transfer.biz.agence' },
    { id: 'abidjan-clim', name: 'Abidjan Clim & Maintenance', detail: 'IMMO-BIZ-2040', type: 'business', categoryKey: 'transfer.biz.maintenance' },
    { id: 'cie-sodeci', name: 'CIE / SODECI Services', detail: 'IMMO-BIZ-3300', type: 'business', categoryKey: 'transfer.biz.utility' }
  ];

  function loadTransactions() {
    var list = readJson(TXN_KEY, null);
    if (Array.isArray(list) && list.length) { return list; }
    var seeded = defaultTransactions();
    writeJson(TXN_KEY, seeded);
    return seeded;
  }

  function saveTransactions(list) {
    writeJson(TXN_KEY, Array.isArray(list) ? list : []);
  }

  function txnNowIso() {
    return new Date().toISOString();
  }

  function txnId() {
    return 'TXN-' + new Date().getFullYear() + '-' + String(Math.floor(1000 + Math.random() * 9000));
  }

  function defaultTransactions() {
    // Démo réaliste (FCFA). À remplacer par /api/transactions (PHP/MySQL).
    return [
      {
        id: 'TXN-2026-8841',
        type: 'sent',
        counterparty: 'Aïcha Koné',
        counterpartyType: 'user',
        counterpartyDetail: '+225 07 08 09 10 11',
        method: 'orange',
        amount: 150000,
        fee: 1500,
        total: 151500,
        note: 'Loyer Novembre - Apt 201',
        status: 'completed',
        date: '2026-11-05T09:30:00Z'
      },
      {
        id: 'TXN-2026-8842',
        type: 'sent',
        counterparty: 'Abidjan Clim & Maintenance',
        counterpartyType: 'business',
        counterpartyDetail: 'IMMO-BIZ-2040',
        method: 'wallet',
        amount: 45000,
        fee: 0,
        total: 45000,
        note: 'Réparation climatisation - Villa Cocody',
        status: 'completed',
        date: '2026-11-07T14:15:00Z'
      },
      {
        id: 'TXN-2026-8843',
        type: 'topup',
        counterparty: 'IMMO-WORLD Wallet',
        counterpartyType: 'business',
        counterpartyDetail: 'Wave',
        method: 'wave',
        amount: 100000,
        fee: 0,
        total: 100000,
        note: 'Rechargement portefeuille',
        status: 'completed',
        date: '2026-11-08T08:05:00Z'
      },
      {
        id: 'TXN-2026-8844',
        type: 'received',
        counterparty: 'Moussa Traoré',
        counterpartyType: 'user',
        counterpartyDetail: '+225 05 44 33 22 11',
        method: 'mtn',
        amount: 250000,
        fee: 0,
        total: 250000,
        note: 'Loyer Novembre - Studio Marcory',
        status: 'completed',
        date: '2026-11-10T16:42:00Z'
      }
    ];
  }

  function txnMethodLabel(method) {
    return t('txn.method.' + (method || 'wallet'));
  }

  function txnStatusLabel(status) {
    return status === 'pending' ? t('txn.status.pending') : t('txn.status.completed');
  }

  function txnTypeLabel(type) {
    if (type === 'received') { return t('txn.type.received'); }
    if (type === 'topup') { return t('txn.type.topup'); }
    return t('txn.type.sent');
  }

  function txnDateLabel(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) { return String(iso || ''); }
    try {
      return d.toLocaleString(currentLang === 'fr' ? 'fr-FR' : 'en-GB', {
        day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
      });
    } catch (e) {
      return d.toISOString().slice(0, 16).replace('T', ' ');
    }
  }

  function txnMethodIcon(method) {
    if (method === 'orange' || method === 'mtn') { return 'mobile-screen-button'; }
    if (method === 'wave') { return 'wave-square'; }
    if (method === 'card') { return 'credit-card'; }
    return 'wallet';
  }

  function txnMethodIconClass(method) {
    if (method === 'orange') { return 'pay-orange'; }
    if (method === 'mtn') { return 'pay-mtn'; }
    if (method === 'wave') { return 'pay-wave'; }
    if (method === 'wallet') { return 'pay-wallet'; }
    return '';
  }

  function txnAmountPrefix(type) {
    return type === 'received' || type === 'topup' ? '+' : '-';
  }

  function escapeAttr(value) {
    return escapeHtml(String(value == null ? '' : value));
  }

  function renderTransactions() {
    var list = $('#txnList');
    if (!list) { return; }
    var items = loadTransactions().slice().sort(function (a, b) {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
    if (transferState.filter && transferState.filter !== 'all') {
      items = items.filter(function (tx) { return tx.type === transferState.filter; });
    }
    if (!items.length) {
      list.innerHTML = '<p class="empty-state">' + escapeHtml(t('txn.empty')) + '</p>';
      return;
    }
    list.innerHTML = items.map(function (tx) {
      var positive = tx.type === 'received' || tx.type === 'topup';
      var badgeClass = tx.counterpartyType === 'business' ? 'is-business' : 'is-user';
      var badgeLabel = tx.counterpartyType === 'business' ? t('txn.badge.business') : t('txn.badge.user');
      var statusClass = tx.status === 'pending' ? 'is-pending' : 'is-completed';
      return '<article class="txn-item">' +
        '<div class="txn-icon ' + txnMethodIconClass(tx.method) + '" aria-hidden="true"><i class="fa-solid fa-' + txnMethodIcon(tx.method) + '"></i></div>' +
        '<div class="txn-main">' +
          '<div class="txn-top">' +
            '<strong class="txn-name">' + escapeHtml(tx.counterparty || '') + '</strong>' +
            '<span class="txn-badge ' + badgeClass + '">' + escapeHtml(badgeLabel) + '</span>' +
          '</div>' +
          '<div class="txn-meta">' +
            '<span>' + escapeHtml(txnTypeLabel(tx.type)) + '</span>' +
            '<span class="txn-dot" aria-hidden="true">·</span>' +
            '<span>' + escapeHtml(txnMethodLabel(tx.method)) + '</span>' +
            '<span class="txn-dot" aria-hidden="true">·</span>' +
            '<span>' + escapeHtml(txnDateLabel(tx.date)) + '</span>' +
          '</div>' +
          '<div class="txn-bottom">' +
            '<span class="txn-status ' + statusClass + '">' + escapeHtml(txnStatusLabel(tx.status)) + '</span>' +
            '<button type="button" class="txn-receipt-btn" data-txn-receipt="' + escapeAttr(tx.id) + '">' + escapeHtml(t('txn.receipt')) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="txn-amount ' + (positive ? 'is-plus' : 'is-minus') + '">' +
          '<strong>' + (positive ? '+' : '-') + ' ' + escapeHtml(formatFcfa(tx.amount)) + '</strong>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  function setTxnFilter(filter) {
    transferState.filter = filter || 'all';
    $$('.txn-filter').forEach(function (btn) {
      var active = btn.getAttribute('data-txn-filter') === transferState.filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    renderTransactions();
  }

  function getTransferAmount() {
    var input = $('#transferAmount');
    var raw = input ? digitsOnly(input.value) : '';
    return parseInt(raw, 10) || 0;
  }

  function getTransferFee(amount, method) {
    if (!(amount > 0)) { return 0; }
    if (method === 'wallet') { return 0; }
    return Math.round(amount * TRANSFER_FEE_RATE);
  }

  function refreshTransferUi() {
    var walletNote = $('#transferWalletNote');
    if (walletNote) {
      walletNote.textContent = t('transfer.method.walletNote') + ' · ' + t('boost.walletBalance', { amount: formatFcfa(loadWallet()) });
    }

    var amount = getTransferAmount();
    var fee = getTransferFee(amount, transferState.method);
    var total = amount + fee;
    var feeEl = $('#transferFeeValue');
    var totalEl = $('#transferTotalValue');
    if (feeEl) { feeEl.textContent = formatFcfa(fee); }
    if (totalEl) { totalEl.textContent = formatFcfa(total); }

    // Met à jour les options B2B (labels bilingues).
    var b2b = $('#transferB2bTo');
    if (b2b) {
      var opts = b2b.options;
      if (opts[0]) { opts[0].textContent = t('transfer.recipient.b2bPh'); }
      for (var i = 1; i < opts.length; i++) {
        var biz = TRANSFER_BUSINESSES.find(function (b) { return b.id === opts[i].value; });
        if (biz) { opts[i].textContent = biz.name + ' · ' + t(biz.categoryKey); }
      }
    }
  }

  function renderTransferSuggestions() {
    var box = $('#transferSuggestions');
    if (!box) { return; }
    // Suggestions rapides : locataires existants + propriétaires démo.
    var suggestions = [];
    var tenants = [];
    try { tenants = loadTenants(); } catch (e) { tenants = []; }
    tenants.forEach(function (tenant) {
      if (tenant && tenant.name) {
        suggestions.push({
          label: tenant.name,
          value: tenant.phone ? ('+225 ' + String(tenant.phone).replace(/^(\+?225)?\s*/, '')) : (tenant.id ? ('IMMO-' + String(tenant.id).slice(-4).toUpperCase()) : tenant.name),
          meta: tenant.propertyLabel || ''
        });
      }
    });
    // Propriétaires / contacts démo (fallback utile).
    [
      { label: 'M. Kouassi (Propriétaire)', value: '+225 01 02 03 04 05', meta: 'Cocody' },
      { label: 'Mme Aïcha Diallo', value: '+225 07 77 66 55 44', meta: 'Marcory' }
    ].forEach(function (s) {
      if (!suggestions.some(function (x) { return x.value === s.value; })) { suggestions.push(s); }
    });

    box.innerHTML = '<span class="transfer-suggestions-label">' + escapeHtml(t('transfer.quickFill')) + '</span>' +
      suggestions.slice(0, 4).map(function (s) {
        return '<button type="button" class="transfer-suggestion" data-transfer-suggest="' + escapeAttr(s.value) + '" data-transfer-suggest-name="' + escapeAttr(s.label) + '">' +
          '<strong>' + escapeHtml(s.label) + '</strong>' +
          '<span>' + escapeHtml(s.value) + (s.meta ? ' · ' + escapeHtml(s.meta) : '') + '</span>' +
        '</button>';
      }).join('');
  }

  function setTransferType(type) {
    transferState.type = type === 'b2b' ? 'b2b' : 'p2p';
    $$('.transfer-type-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-transfer-type') === transferState.type;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    $$('.transfer-recipient[data-recipient]').forEach(function (block) {
      block.hidden = block.getAttribute('data-recipient') !== transferState.type;
    });
    clearFieldState('transferP2pTo');
    clearFieldState('transferB2bTo');
  }

  function setTransferMethod(method) {
    transferState.method = method || 'wallet';
    $$('#transferMethodList .pay-choice-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-method') === transferState.method;
      btn.classList.toggle('is-selected', active);
    });
    clearFieldState('transferMethod');
    refreshTransferUi();
  }

  function openTransferPin() {
    var box = $('#transferPinBox');
    var input = $('#transferPinInput');
    if (box) {
      box.hidden = false;
      if (box.scrollIntoView) { box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    }
    if (input) { input.value = ''; input.focus(); }
    clearFieldState('transferPin');
  }

  function closeTransferPin() {
    var box = $('#transferPinBox');
    var input = $('#transferPinInput');
    if (box) { box.hidden = true; }
    if (input) { input.value = ''; }
    clearFieldState('transferPin');
    transferState.pending = null;
  }

  function currentTransferRecipient() {
    if (transferState.type === 'b2b') {
      var sel = $('#transferB2bTo');
      var id = sel ? sel.value : '';
      var biz = TRANSFER_BUSINESSES.find(function (b) { return b.id === id; });
      return biz ? { name: biz.name, detail: biz.detail, type: 'business' } : null;
    }
    var input = $('#transferP2pTo');
    var value = input ? String(input.value).trim() : '';
    if (!value) { return null; }
    // Accepte +225 / 10 chiffres ou identifiant IMMO-xxxx.
    var phoneDigits = digitsOnly(value);
    var isPhone = /^(225)?\d{10}$/.test(phoneDigits) || /^\+?225[\s\d]{10,}$/.test(value);
    var isId = /^IMMO[- ]?[A-Z0-9]{3,}$/i.test(value);
    if (!isPhone && !isId) { return null; }
    var detail = value;
    if (isPhone) {
      var local = phoneDigits.slice(-10);
      detail = '+225 ' + local.replace(/(\d{2})(?=\d)/g, '$1 ').trim();
    }
    // Nom affiché : suggestion correspondante ou valeur.
    var suggestBtn = document.querySelector('[data-transfer-suggest="' + CSS.escape(value) + '"]');
    var name = (suggestBtn && suggestBtn.getAttribute('data-transfer-suggest-name')) || detail;
    return { name: name, detail: detail, type: 'user' };
  }

  function submitTransfer() {
    var recipient = currentTransferRecipient();
    var amount = getTransferAmount();
    var method = transferState.method;
    var noteInput = $('#transferNote');
    var note = noteInput ? String(noteInput.value).trim() : '';
    var firstInvalid = null;

    if (!recipient) {
      if (transferState.type === 'b2b') {
        setFieldError('transferB2bTo', 'transfer.err.business');
        firstInvalid = $('#transferB2bTo');
      } else {
        setFieldError('transferP2pTo', 'transfer.err.recipient');
        firstInvalid = $('#transferP2pTo');
      }
    }
    if (!(amount > 0)) {
      setFieldError('transferAmount', 'transfer.err.amount');
      if (!firstInvalid) { firstInvalid = $('#transferAmount'); }
    }
    if (!method) {
      setFieldError('transferMethod', 'transfer.err.method');
    }
    if (recipient && amount > 0 && method === 'wallet' && loadWallet() < amount) {
      setFieldError('transferAmount', 'transfer.err.insufficient');
      if (!firstInvalid) { firstInvalid = $('#transferAmount'); }
    }
    if (firstInvalid) { firstInvalid.focus(); return; }
    if (!recipient || !(amount > 0) || !method) { return; }

    transferState.pending = {
      type: 'sent',
      counterparty: recipient.name,
      counterpartyType: recipient.type,
      counterpartyDetail: recipient.detail,
      method: method,
      amount: amount,
      fee: getTransferFee(amount, method),
      total: amount + getTransferFee(amount, method),
      note: note || (transferState.type === 'b2b' ? t('transfer.type.b2b') : t('transfer.type.p2p')),
      status: 'completed'
    };
    openTransferPin();
  }

  function confirmTransferPin() {
    var pin = $('#transferPinInput');
    var value = pin ? digitsOnly(pin.value) : '';
    if (value.length !== 4) {
      setFieldError('transferPin', 'transfer.pin.err');
      if (pin) { pin.focus(); }
      return;
    }
    var pending = transferState.pending;
    if (!pending) { closeTransferPin(); return; }

    // Débit portefeuille (démo front) ; plus tard transaction atomique côté serveur.
    if (pending.method === 'wallet') {
      if (loadWallet() < pending.amount) {
        closeTransferPin();
        setFieldError('transferAmount', 'transfer.err.insufficient');
        toast(t('transfer.err.insufficient'));
        return;
      }
      store.set(WALLET_KEY, String(loadWallet() - pending.amount));
    }

    var tx = Object.assign({
      id: txnId(),
      date: txnNowIso()
    }, pending);
    var list = loadTransactions();
    list.unshift(tx);
    saveTransactions(list);

    closeTransferPin();
    // Reset form
    var amountEl = $('#transferAmount');
    var noteEl = $('#transferNote');
    var p2p = $('#transferP2pTo');
    var b2b = $('#transferB2bTo');
    if (amountEl) { amountEl.value = ''; }
    if (noteEl) { noteEl.value = ''; }
    if (p2p) { p2p.value = ''; }
    if (b2b) { b2b.value = ''; }
    clearFieldState('transferAmount');
    clearFieldState('transferP2pTo');
    clearFieldState('transferB2bTo');

    refreshPayment();
    renderTransactions();
    refreshTransferUi();
    toast(t('transfer.success.sent', { amount: formatFcfa(tx.amount), name: tx.counterparty }));
  }

  function openTxnReceipt(txId) {
    var tx = loadTransactions().find(function (item) { return item.id === txId; });
    if (!tx) { return; }
    var isTopup = tx.type === 'topup';
    var isReceived = tx.type === 'received';
    var sender = isTopup
      ? (t('payReceipt.sender.' + (tx.method || 'wallet')) || tx.counterparty)
      : (isReceived ? (tx.counterparty + (tx.counterpartyDetail ? ' (' + tx.counterpartyDetail + ')' : '')) : t('payReceipt.sender.you'));
    var recipient = isTopup
      ? t('payReceipt.sender.wallet')
      : (isReceived ? t('payReceipt.sender.you') : (tx.counterparty + (tx.counterpartyDetail ? ' (' + tx.counterpartyDetail + ')' : '')));
    var channel = txnMethodLabel(tx.method);
    var status = txnStatusLabel(tx.status);

    var body = '<div class="receipt-doc" id="txnReceiptDoc">' +
      '<div class="receipt-head">' +
        '<div class="receipt-brand">' +
          '<span class="receipt-brand-mark"><img src="assets/img/app-icon.png" alt="" aria-hidden="true"></span>' +
          '<span class="receipt-brand-name">IMMO-<span>WORLD</span></span>' +
        '</div>' +
        '<div class="receipt-head-title">' +
          '<span>' + escapeHtml(t('payReceipt.title')) + '</span>' +
          '<small>' + escapeHtml(tx.id) + '</small>' +
        '</div>' +
      '</div>' +
      '<div class="receipt-meta">' +
        '<div><span>' + escapeHtml(t('payReceipt.id')) + '</span><strong>' + escapeHtml(tx.id) + '</strong></div>' +
        '<div><span>' + escapeHtml(t('payReceipt.date')) + '</span><strong>' + escapeHtml(txnDateLabel(tx.date)) + '</strong></div>' +
      '</div>' +
      '<div class="receipt-parties">' +
        '<div class="receipt-party">' +
          '<span class="receipt-party-label">' + escapeHtml(t('payReceipt.sender')) + '</span>' +
          '<strong>' + escapeHtml(sender) + '</strong>' +
        '</div>' +
        '<div class="receipt-party">' +
          '<span class="receipt-party-label">' + escapeHtml(t('payReceipt.recipient')) + '</span>' +
          '<strong>' + escapeHtml(recipient) + '</strong>' +
          '<span>' + escapeHtml(tx.counterpartyType === 'business' ? t('txn.badge.business') : t('txn.badge.user')) + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="receipt-details">' +
        '<div class="receipt-detail"><span>' + escapeHtml(t('payReceipt.channel')) + '</span><strong>' + escapeHtml(channel) + '</strong></div>' +
        '<div class="receipt-detail"><span>' + escapeHtml(t('payReceipt.status')) + '</span><strong>' + escapeHtml(status) + '</strong></div>' +
        '<div class="receipt-detail"><span>' + escapeHtml(t('payReceipt.amount')) + '</span><strong>' + escapeHtml(formatFcfa(tx.amount)) + '</strong></div>' +
        '<div class="receipt-detail"><span>' + escapeHtml(t('payReceipt.fee')) + '</span><strong>' + escapeHtml(formatFcfa(tx.fee || 0)) + '</strong></div>' +
        '<div class="receipt-detail"><span>' + escapeHtml(t('payReceipt.total')) + '</span><strong>' + escapeHtml(formatFcfa(tx.total || tx.amount)) + '</strong></div>' +
        '<div class="receipt-detail"><span>' + escapeHtml(t('payReceipt.note')) + '</span><strong>' + escapeHtml(tx.note || '-') + '</strong></div>' +
      '</div>' +
      '<div class="receipt-total">' +
        '<span>' + escapeHtml(t('payReceipt.total')) + '</span>' +
        '<strong>' + escapeHtml(formatFcfa(tx.total || tx.amount)) + '</strong>' +
      '</div>' +
      '<p class="receipt-footer">' + escapeHtml(t('payReceipt.footer')) + '</p>' +
    '</div>' +
    '<div class="receipt-actions modal-actions">' +
      '<button type="button" class="btn btn-ghost" data-receipt-copy-txn="' + escapeAttr(tx.id) + '">' +
        '<i class="fa-solid fa-copy" aria-hidden="true"></i> ' + escapeHtml(t('payReceipt.copy')) + '</button>' +
      '<button type="button" class="btn btn-orange" data-receipt-print>' +
        '<i class="fa-solid fa-print" aria-hidden="true"></i> ' + escapeHtml(t('payReceipt.print')) + '</button>' +
    '</div>';

    currentReceipt = null;
    currentTxnReceiptId = tx.id;
    openModal(t('payReceipt.title'), t('payReceipt.sub'), body, { wide: true });
  }

  function copyTxnReceipt(txId) {
    var tx = loadTransactions().find(function (item) { return item.id === txId; });
    if (!tx) { return; }
    var text = [
      t('payReceipt.title') + ' — IMMO-WORLD',
      t('payReceipt.id') + ': ' + tx.id,
      t('payReceipt.date') + ': ' + txnDateLabel(tx.date),
      t('payReceipt.sender') + ': ' + (tx.type === 'sent' ? t('payReceipt.sender.you') : tx.counterparty),
      t('payReceipt.recipient') + ': ' + (tx.type === 'sent' ? tx.counterparty : t('payReceipt.sender.you')),
      t('payReceipt.channel') + ': ' + txnMethodLabel(tx.method),
      t('payReceipt.amount') + ': ' + formatFcfa(tx.amount),
      t('payReceipt.fee') + ': ' + formatFcfa(tx.fee || 0),
      t('payReceipt.total') + ': ' + formatFcfa(tx.total || tx.amount),
      t('payReceipt.status') + ': ' + txnStatusLabel(tx.status),
      t('payReceipt.note') + ': ' + (tx.note || '-')
    ].join('\n');

    var done = function () { toast(t('payReceipt.copied')); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { legacyCopy(text, done); });
    } else {
      legacyCopy(text, done);
    }
  }

  function bindTransferUi() {
    // Onglets paiement.
    $$('.seg-btn[data-pay-tab-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-pay-tab-btn');
        $$('.seg-btn[data-pay-tab-btn]').forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        $$('.pay-tab-panel[data-pay-tab]').forEach(function (panel) {
          panel.hidden = panel.getAttribute('data-pay-tab') !== target;
        });
        if (target === 'transfer') { renderTransactions(); refreshTransferUi(); renderTransferSuggestions(); }
        if (target !== 'transfer') { closeTransferPin(); }
      });
    });

    // Type de transfert.
    $$('.transfer-type-btn').forEach(function (btn) {
      btn.addEventListener('click', function () { setTransferType(btn.getAttribute('data-transfer-type')); });
    });

    // Suggestions P2P.
    var suggestionBox = $('#transferSuggestions');
    if (suggestionBox) {
      suggestionBox.addEventListener('click', function (event) {
        var btn = event.target.closest('[data-transfer-suggest]');
        if (!btn) { return; }
        var input = $('#transferP2pTo');
        if (input) { input.value = btn.getAttribute('data-transfer-suggest') || ''; input.focus(); }
        clearFieldState('transferP2pTo');
      });
    }

    // Montant.
    var amountInput = $('#transferAmount');
    if (amountInput) {
      amountInput.addEventListener('input', function () {
        amountInput.value = amountInput.value.replace(/[^\d\s]/g, '');
        clearFieldState('transferAmount');
        refreshTransferUi();
      });
    }

    // Méthode.
    $$('#transferMethodList .pay-choice-btn').forEach(function (btn) {
      btn.addEventListener('click', function () { setTransferMethod(btn.getAttribute('data-method')); });
    });

    // Continue / PIN.
    var continueBtn = $('#transferContinueBtn');
    if (continueBtn) { continueBtn.addEventListener('click', submitTransfer); }
    var pinCancel = $('#transferPinCancel');
    if (pinCancel) { pinCancel.addEventListener('click', closeTransferPin); }
    var pinConfirm = $('#transferPinConfirm');
    if (pinConfirm) { pinConfirm.addEventListener('click', confirmTransferPin); }
    var pinInput = $('#transferPinInput');
    if (pinInput) {
      pinInput.addEventListener('input', function () {
        pinInput.value = digitsOnly(pinInput.value).slice(0, 4);
        clearFieldState('transferPin');
      });
      pinInput.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); confirmTransferPin(); }
      });
    }

    // Filtres historique.
    $$('.txn-filter').forEach(function (btn) {
      btn.addEventListener('click', function () { setTxnFilter(btn.getAttribute('data-txn-filter')); });
    });

    // Délégation clics reçus (modal reçu transaction).
    document.addEventListener('click', function (event) {
      var receiptBtn = event.target.closest('[data-txn-receipt]');
      if (receiptBtn) {
        event.preventDefault();
        openTxnReceipt(receiptBtn.getAttribute('data-txn-receipt'));
        return;
      }
      var copyBtn = event.target.closest('[data-receipt-copy-txn]');
      if (copyBtn) {
        event.preventDefault();
        copyTxnReceipt(copyBtn.getAttribute('data-receipt-copy-txn'));
      }
    });

    renderTransferSuggestions();
    refreshTransferUi();
    renderTransactions();
  }

  /* ---------- Boutique : boost d'une annonce ---------- */
  var BOOSTS = {
    boost7: { price: 5000, key: 'boost.pkg.boost7' },
    featured30: { price: 15000, key: 'boost.pkg.featured30' },
    agency: { price: 45000, key: 'boost.pkg.agency' }
  };

  function boostMethods() {
    return [
      { value: 'wallet', label: t('boost.walletMethod'), note: t('boost.walletBalance', { amount: formatFcfa(loadWallet()) }), icon: 'wallet', cls: 'pay-wallet' },
      { value: 'orange', label: t('boost.mobileOrange'), note: t('pay.mainAccount'), icon: 'mobile-screen-button', cls: 'pay-orange' },
      { value: 'mtn', label: t('boost.mobileMtn'), note: t('pay.mtnNote'), icon: 'mobile-screen-button', cls: 'pay-mtn' },
      { value: 'wave', label: t('boost.mobileWave'), note: t('pay.waveNote'), icon: 'wave-square', cls: 'pay-wave' }
    ];
  }

  function boostSuccessModal(name, detail) {
    openModal(
      t('boost.title'),
      name,
      '<div class="success-box">' +
        '<span class="success-icon" aria-hidden="true"><i class="fa-solid fa-circle-check"></i></span>' +
        '<strong>' + escapeHtml(t('boost.success', { name: name })) + '</strong>' +
        '<span>' + escapeHtml(detail) + '</span>' +
      '</div>' +
      '<div class="modal-actions">' +
        '<button type="button" class="btn btn-orange btn-block" data-close-modal>' + escapeHtml(t('modal.close')) + '</button>' +
      '</div>'
    );
  }

  function boostModal(code) {
    var boost = BOOSTS[code];
    if (!boost) { return; }

    var propertyOptions = MANAGED.map(function (property) {
      return '<option value="' + escapeHtml(property.id) + '">' + escapeHtml(property.name || '') + '</option>';
    }).join('');

    var selectedMethod = '';

    openModal(
      t('boost.title'),
      t(boost.key) + ' · ' + formatFcfa(boost.price),
      '<form class="stack" id="boostForm">' +
        '<label class="field">' +
          '<span>' + escapeHtml(t('boost.property')) + '</span>' +
          '<select id="boostProperty">' +
            '<option value="">' + escapeHtml(t('boost.propertyPh')) + '</option>' + propertyOptions +
          '</select>' +
          '<em class="field-error" data-error-for="boostProperty" hidden></em>' +
        '</label>' +
        '<div class="boost-summary">' +
          '<div><span>' + escapeHtml(t('boost.package')) + '</span><strong>' + escapeHtml(t(boost.key)) + '</strong></div>' +
          '<div><span>' + escapeHtml(t('boost.total')) + '</span><strong>' + escapeHtml(formatFcfa(boost.price)) + '</strong></div>' +
        '</div>' +
        '<div class="field-label">' + escapeHtml(t('boost.method')) + '</div>' +
        methodButtonsHtml('boost', boostMethods(), '') +
        '<em class="field-error" data-error-for="boostMethods" hidden></em>' +
        '<div class="modal-actions">' +
          '<button type="button" class="btn btn-ghost" data-close-modal>' + escapeHtml(t('modal.cancel')) + '</button>' +
          '<button type="submit" class="btn btn-orange">' + escapeHtml(t('boost.confirm')) + '</button>' +
        '</div>' +
      '</form>'
    );

    var select = $('#boostProperty');
    if (select) { select.addEventListener('change', function () { clearFieldState('boostProperty'); }); }
    bindMethodChoice('boost', function (value) {
      selectedMethod = value;
      clearFieldState('boostMethods');
    });

    var form = $('#boostForm');
    if (!form) { return; }
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var propertyId = select ? select.value : '';
      var firstInvalid = null;
      if (!propertyId) { setFieldError('boostProperty', 'boost.errProperty'); firstInvalid = select; }
      if (!selectedMethod) { setFieldError('boostMethods', 'boost.errMethod'); }
      if (firstInvalid) { firstInvalid.focus(); return; }
      if (!selectedMethod) { return; }

      var property = MANAGED_BY_ID[propertyId];
      var name = property ? property.name : '';

      if (selectedMethod === 'wallet') {
        if (loadWallet() < boost.price) { toast(t('boost.insufficient')); return; }
        store.set(WALLET_KEY, String(loadWallet() - boost.price));
        refreshPayment();
        boostSuccessModal(name, t('boost.walletPaid', { amount: formatFcfa(boost.price) }));
        return;
      }

      var methodName = selectedMethod === 'orange'
        ? t('pay.method.orange')
        : (selectedMethod === 'mtn' ? t('pay.method.mtn') : t('pay.method.wave'));
      boostSuccessModal(name, t('boost.mobilePaid', { amount: formatFcfa(boost.price), method: methodName }));
    });
  }

  /* ---------- Annonces : j'aime & commentaires ---------- */
  function cardKey(card) {
    return 'p-' + (card.dataset.lot || '') + '-' + (card.dataset.ilot || '');
  }

  function applyLikes() {
    var state = readJson(LIKES_KEY, {});
    if (!state || typeof state !== 'object') { return; }
    $$('.property-card').forEach(function (card) {
      var entry = state[cardKey(card)];
      if (!entry) { return; }
      var button = $('[data-action="like"]', card);
      var countEl = $('.like-count', card);
      if (countEl && typeof entry.count === 'number') { countEl.textContent = String(entry.count); }
      if (button && entry.liked) {
        button.classList.add('is-liked');
        button.setAttribute('aria-pressed', 'true');
      }
    });
  }

  function toggleLike(card, trigger) {
    var countEl = $('.like-count', trigger);
    var count = parseInt(countEl ? countEl.textContent : '0', 10) || 0;
    var liked = !trigger.classList.contains('is-liked');

    trigger.classList.toggle('is-liked', liked);
    trigger.setAttribute('aria-pressed', liked ? 'true' : 'false');
    count = liked ? count + 1 : Math.max(0, count - 1);
    if (countEl) { countEl.textContent = String(count); }

    var state = readJson(LIKES_KEY, {});
    if (!state || typeof state !== 'object') { state = {}; }
    state[cardKey(card)] = { count: count, liked: liked };
    writeJson(LIKES_KEY, state);
  }

  function loadComments() {
    var all = readJson(COMMENTS_KEY, {});
    return (all && typeof all === 'object') ? all : {};
  }

  function commentsModal(card) {
    var meta = propertyMeta(card);
    var key = cardKey(card);

    function listHtml() {
      var list = loadComments()[key] || [];
      if (!list.length) {
        return '<li class="comment-empty">' + escapeHtml(t('comments.empty')) + '</li>';
      }
      return list.map(function (item) {
        return '<li class="comment-item">' +
          '<span class="avatar" aria-hidden="true">' + escapeHtml(initials(item.author || '')) + '</span>' +
          '<div class="comment-main">' +
            '<div class="comment-head"><strong>' + escapeHtml(item.author || '') + '</strong>' +
              '<span>' + escapeHtml(item.when || t('comments.now')) + '</span></div>' +
            '<p>' + escapeHtml(item.body || '') + '</p>' +
          '</div>' +
        '</li>';
      }).join('');
    }

    function countLabel() {
      var count = (loadComments()[key] || []).length;
      return count === 1 ? t('comments.one') : t('comments.count', { count: count });
    }

    openModal(
      t('comments.title'),
      meta.title,
      miniProperty(card) +
      '<div class="comments-count" id="commentsCount">' + escapeHtml(countLabel()) + '</div>' +
      '<ul class="comment-list" id="commentList">' + listHtml() + '</ul>' +
      '<form class="stack comment-form" id="commentForm">' +
        '<label class="field">' +
          '<textarea id="commentText" rows="2" placeholder="' + escapeHtml(t('comments.placeholder')) + '"></textarea>' +
          '<em class="field-error" data-error-for="commentText" hidden></em>' +
        '</label>' +
        '<div class="modal-actions">' +
          '<button type="button" class="btn btn-ghost" data-close-modal>' + escapeHtml(t('modal.cancel')) + '</button>' +
          '<button type="submit" class="btn btn-orange">' + escapeHtml(t('comments.post')) + '</button>' +
        '</div>' +
      '</form>'
    );

    var form = $('#commentForm');
    var textarea = $('#commentText');
    if (!form) { return; }
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var body = textarea ? textarea.value.trim() : '';
      if (!body) { setFieldError('commentText', 'comments.errEmpty'); return; }

      var all = loadComments();
      var list = all[key] || [];
      list.unshift({ author: t('comments.you'), body: body, when: t('comments.now'), date: new Date().toISOString() });
      all[key] = list.slice(0, 50);
      writeJson(COMMENTS_KEY, all);

      if (textarea) { textarea.value = ''; }
      clearFieldState('commentText');
      var ul = $('#commentList');
      if (ul) { ul.innerHTML = listHtml(); }
      var countEl = $('#commentsCount');
      if (countEl) { countEl.textContent = countLabel(); }
      toast(t('comments.posted'));
    });
  }

  /* ---------- Messagerie : fil de discussion ---------- */
  function conversationData(agent) {
    var conversations = {
      'Fatou Diallo': {
        lot: '33', ilot: '5', commune: 'Cocody',
        property: tx('Studio meublé cosy', 'Cosy furnished studio'),
        messages: [
          { from: 'them', text: tx('Bonjour, le studio est-il encore disponible ?', 'Hello, is the studio still available?'), time: '09:12' },
          { from: 'them', type: 'voice', seconds: 42, time: '09:14' },
          { from: 'me', text: tx('Oui, il est toujours disponible. Souhaitez-vous une visite ?', 'Yes, it is still available. Would you like a visit?'), time: '09:18' }
        ]
      },
      'Awa Koné': {
        lot: '210', ilot: '44', commune: 'Bingerville',
        property: tx('Duplex avec piscine', 'Duplex with pool'),
        messages: [
          { from: 'them', text: tx('Bonjour, le duplex est toujours disponible ?', 'Hello, is the duplex still available?'), time: '08:40' },
          { from: 'me', text: tx('Bonjour Awa, oui. Le loyer est de 450 000 FCFA par mois.', 'Hi Awa, yes. Rent is 450,000 FCFA per month.'), time: '08:52' },
          { from: 'them', text: tx('Parfait, je peux visiter samedi à 10h ?', 'Great, can I visit on Saturday at 10 AM?'), time: '09:03' }
        ]
      },
      'Yao Kouassi': {
        lot: '88', ilot: '12', commune: 'Marcory',
        property: tx('Appartement standing 3 pièces', 'Premium 3-room apartment'),
        messages: [
          { from: 'them', text: tx('Bonjour, je peux visiter samedi à 10h.', 'Hello, I can visit on Saturday at 10 AM.'), time: tx('hier', 'yesterday') },
          { from: 'me', text: tx('Très bien, je vous confirme le créneau.', 'Great, I confirm the slot.'), time: tx('hier', 'yesterday') }
        ]
      },
      'Agence Ivoire Immo': {
        lot: '51', ilot: '8', commune: 'Plateau',
        property: tx('Bureau aménagé open-space', 'Furnished open-space office'),
        messages: [
          { from: 'them', text: tx('Voici le dossier complet du bureau.', 'Here is the complete office file.'), time: tx('hier', 'yesterday') },
          { from: 'them', type: 'file', name: tx('Dossier bureau.pdf', 'Office file.pdf'), time: tx('hier', 'yesterday') }
        ]
      }
    };

    var data = conversations[agent] || { lot: '', ilot: '', commune: '', property: '', messages: [] };
    data.agent = agent;
    return data;
  }

  function loadChats() {
    var all = readJson(CHATS_KEY, {});
    return (all && typeof all === 'object') ? all : {};
  }

  function saveChatMessage(agent, message) {
    var all = loadChats();
    var list = all[agent] || [];
    list.push(message);
    all[agent] = list.slice(-100);
    writeJson(CHATS_KEY, all);
  }

  function voiceBars(seconds) {
    var out = '';
    for (var index = 0; index < 18; index += 1) {
      var height = 28 + ((index * 37 + (seconds || 0)) % 62);
      out += '<i style="--h:' + height + '%"></i>';
    }
    return out;
  }

  function messageBubble(message) {
    var side = message.from === 'me' ? 'is-me' : 'is-them';

    if (message.type === 'voice') {
      return '<li class="chat-msg ' + side + '">' +
        '<div class="voice-note" data-voice-seconds="' + (message.seconds || 0) + '">' +
          '<button type="button" class="voice-note-play" data-voice-play aria-label="' + escapeHtml(t('chat.voice')) + '">' +
            '<i class="fa-solid fa-play" aria-hidden="true"></i>' +
          '</button>' +
          '<span class="voice-note-bars" aria-hidden="true">' + voiceBars(message.seconds) + '</span>' +
          '<span class="voice-note-time">' + escapeHtml(formatTime(message.seconds || 0)) + '</span>' +
        '</div>' +
        '<span class="chat-time">' + escapeHtml(message.time || '') + '</span>' +
      '</li>';
    }

    if (message.type === 'file') {
      return '<li class="chat-msg ' + side + '">' +
        '<div class="chat-file"><i class="fa-solid fa-file-pdf" aria-hidden="true"></i> ' +
          escapeHtml(message.name || '') + '</div>' +
        '<span class="chat-time">' + escapeHtml(message.time || '') + '</span>' +
      '</li>';
    }

    return '<li class="chat-msg ' + side + '">' +
      '<p>' + escapeHtml(message.text || '') + '</p>' +
      '<span class="chat-time">' + escapeHtml(message.time || '') + '</span>' +
    '</li>';
  }

  var chatVoiceTimer = null;

  function stopChatVoice() {
    if (chatVoiceTimer) { window.clearInterval(chatVoiceTimer); }
    chatVoiceTimer = null;
  }

  function bindVoiceNotes() {
    $$('[data-voice-play]').forEach(function (button) {
      button.addEventListener('click', function () {
        var note = button.closest('.voice-note');
        var bars = note ? $('.voice-note-bars', note) : null;
        var wasPlaying = !!(note && note.classList.contains('is-playing'));

        stopChatVoice();
        $$('.voice-note').forEach(function (item) {
          item.classList.remove('is-playing');
          var progress = $('.voice-note-bars', item);
          if (progress) { progress.style.setProperty('--progress', '0%'); }
        });
        $$('[data-voice-play] i').forEach(function (icon) { icon.className = 'fa-solid fa-play'; });

        if (wasPlaying || !note) { return; }

        note.classList.add('is-playing');
        var icon = $('i', button);
        if (icon) { icon.className = 'fa-solid fa-pause'; }

        var total = parseInt(note.getAttribute('data-voice-seconds'), 10) || 1;
        var elapsed = 0;
        if (bars) { bars.style.setProperty('--progress', '0%'); }
        chatVoiceTimer = window.setInterval(function () {
          elapsed += 1;
          var percent = Math.min(100, Math.round((elapsed / total) * 100));
          if (bars) { bars.style.setProperty('--progress', percent + '%'); }
          if (elapsed >= total) {
            stopChatVoice();
            note.classList.remove('is-playing');
            if (icon) { icon.className = 'fa-solid fa-play'; }
            if (bars) { bars.style.setProperty('--progress', '0%'); }
          }
        }, 1000);
      });
    });
  }

  function openChat(agent) {
    var data = conversationData(agent);
    var stored = loadChats()[agent] || [];
    var messages = data.messages.concat(stored.map(function (message) {
      return { from: 'me', text: message.text, time: message.time };
    }));

    var rows = messages.length
      ? messages.map(messageBubble).join('')
      : '<li class="chat-empty">' + escapeHtml(t('chat.empty')) + '</li>';

    openModal(
      t('chat.title'),
      t('chat.openThread', { agent: agent }),
      '<div class="chat-thread">' +
        '<div class="chat-top">' +
          '<button type="button" class="btn btn-ghost btn-mini" data-chat-back>' +
            '<i class="fa-solid fa-arrow-left" aria-hidden="true"></i> ' + escapeHtml(t('chat.back')) +
          '</button>' +
          '<span class="chat-agent">' +
            '<span class="avatar" aria-hidden="true">' + escapeHtml(initials(agent)) + '</span>' +
            '<span class="chat-agent-main"><strong>' + escapeHtml(agent) + '</strong>' +
              '<span>' + escapeHtml(data.property) + '</span></span>' +
          '</span>' +
        '</div>' +
        '<div class="chat-property"><i class="fa-solid fa-building" aria-hidden="true"></i> ' +
          escapeHtml(t('chat.property')) + ' · Lot ' + escapeHtml(data.lot) + ' / Îlot ' + escapeHtml(data.ilot) +
          ' · ' + escapeHtml(data.commune) + '</div>' +
        '<ul class="chat-list" id="chatList">' + rows + '</ul>' +
        '<form class="chat-form" id="chatForm">' +
          '<input type="text" id="chatInput" autocomplete="off" placeholder="' + escapeHtml(t('chat.placeholder')) +
            '" aria-label="' + escapeHtml(t('chat.placeholder')) + '">' +
          '<button type="submit" class="btn btn-orange btn-mini"><i class="fa-solid fa-paper-plane" aria-hidden="true"></i> ' +
            escapeHtml(t('chat.send')) + '</button>' +
        '</form>' +
      '</div>'
    );

    var back = $('[data-chat-back]', modal);
    if (back) { back.addEventListener('click', function () { closeModal(); }); }

    var form = $('#chatForm');
    var input = $('#chatInput');
    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var text = input ? input.value.trim() : '';
        if (!text) { return; }
        var now = new Date();
        var time = pad(now.getHours()) + ':' + pad(now.getMinutes());
        saveChatMessage(agent, { text: text, time: time, date: now.toISOString() });

        var list = $('#chatList');
        if (list) {
          var empty = $('.chat-empty', list);
          if (empty) { empty.remove(); }
          var holder = document.createElement('div');
          holder.innerHTML = messageBubble({ from: 'me', text: text, time: time });
          var item = holder.firstElementChild;
          if (item) { list.appendChild(item); }
          list.scrollTop = list.scrollHeight;
        }
        if (input) { input.value = ''; input.focus(); }
        toast(t('chat.sent'));
      });
    }

    bindVoiceNotes();
    var list = $('#chatList');
    if (list) { list.scrollTop = list.scrollHeight; }
  }

  /* ---------- Locataires ---------- */
  function loadTenants() {
    var list = readJson(TENANTS_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  /* Statut du bail calculé à partir de la date de fin (60 jours = « bientôt »). */
  function leaseStatus(tenant) {
    if (!tenant || !tenant.end) { return ''; }
    var end = new Date(String(tenant.end) + 'T23:59:59');
    if (isNaN(end.getTime())) { return ''; }
    var days = Math.ceil((end.getTime() - Date.now()) / 86400000);
    if (days < 0) { return 'expired'; }
    if (days <= 60) { return 'expiring'; }
    return 'active';
  }

  function leaseStatusLabel(status, short) {
    if (!status) { return t('tenant.lease.unknown'); }
    return t('tenant.lease.' + (short ? 'short.' : '') + status);
  }

  function leaseBadgeHtml(tenant, short) {
    var status = leaseStatus(tenant);
    if (!status) { return ''; }
    return '<span class="lease-badge is-' + status + '">' +
      escapeHtml(leaseStatusLabel(status, short)) + '</span>';
  }

  function shortDate(iso) {
    if (!iso) { return ''; }
    var parts = String(iso).split('-');
    return parts.length === 3 ? parts[2] + '/' + parts[1] + '/' + parts[0] : String(iso);
  }

  function tenantOptions() {
    var out = '';
    MANAGED.forEach(function (property) {
      out += '<option value="' + escapeHtml(property.id) + '">' + escapeHtml(property.name || '') + '</option>';
      managedUnits(property).forEach(function (unit) {
        out += '<option value="' + escapeHtml(property.id + '::' + unit.id) + '">' +
          escapeHtml((property.name || '') + ' — ' + (unit.name || '')) + '</option>';
      });
    });
    return out;
  }

  function addTenantModal() {
    if (!MANAGED.length) { toast(t('tenant.none')); return; }

    openModal(
      t('tenant.title'),
      t('tenant.sub'),
      '<form class="stack" id="tenantForm">' +
        '<label class="field">' +
          '<span>' + escapeHtml(t('tenant.name')) + '</span>' +
          '<input type="text" id="tenantName" autocomplete="name" placeholder="' + escapeHtml(t('tenant.namePh')) + '">' +
          '<em class="field-error" data-error-for="tenantName" hidden></em>' +
        '</label>' +
        '<label class="field">' +
          '<span>' + escapeHtml(t('tenant.phone')) + '</span>' +
          phoneFieldHtml('tenantPhone', '07 00 00 00 00') +
          '<em class="field-error" data-error-for="tenantPhone" hidden></em>' +
        '</label>' +
        '<label class="field">' +
          '<span>' + escapeHtml(t('tenant.property')) + '</span>' +
          '<select id="tenantProperty">' +
            '<option value="">' + escapeHtml(t('tenant.propertyPh')) + '</option>' + tenantOptions() +
          '</select>' +
          '<em class="field-error" data-error-for="tenantProperty" hidden></em>' +
        '</label>' +
        '<div class="add-grid">' +
          '<label class="field">' +
            '<span>' + escapeHtml(t('tenant.start')) + '</span>' +
            '<input type="date" id="tenantStart">' +
            '<em class="field-error" data-error-for="tenantStart" hidden></em>' +
          '</label>' +
          '<label class="field">' +
            '<span>' + escapeHtml(t('tenant.end')) + '</span>' +
            '<input type="date" id="tenantEnd">' +
          '</label>' +
        '</div>' +
        '<label class="field">' +
          '<span>' + escapeHtml(t('tenant.rent')) + '</span>' +
          '<input type="text" id="tenantRent" inputmode="numeric" placeholder="' + escapeHtml(t('tenant.rentPh')) + '">' +
          '<em class="field-error" data-error-for="tenantRent" hidden></em>' +
        '</label>' +
        '<div class="modal-actions">' +
          '<button type="button" class="btn btn-ghost" data-close-modal>' + escapeHtml(t('modal.cancel')) + '</button>' +
          '<button type="submit" class="btn btn-orange">' + escapeHtml(t('tenant.submit')) + '</button>' +
        '</div>' +
      '</form>'
    );

    ['tenantName', 'tenantPhone', 'tenantProperty', 'tenantStart', 'tenantEnd', 'tenantRent'].forEach(function (id) {
      var field = document.getElementById(id);
      if (!field) { return; }
      var clear = function () { clearFieldState(id); };
      field.addEventListener('input', clear);
      field.addEventListener('change', clear);
    });

    var rent = $('#tenantRent');
    if (rent) {
      rent.addEventListener('input', function () { rent.value = rent.value.replace(/[^\d\s]/g, ''); });
    }

    var form = $('#tenantForm');
    if (!form) { return; }
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var nameEl = $('#tenantName');
      var phoneEl = $('#tenantPhone');
      var propertyEl = $('#tenantProperty');
      var startEl = $('#tenantStart');
      var endEl = $('#tenantEnd');

      var name = nameEl ? nameEl.value.trim() : '';
      var phone = phoneEl ? phoneEl.value.trim() : '';
      var propertyValue = propertyEl ? propertyEl.value : '';
      var start = startEl ? startEl.value : '';
      var end = endEl ? endEl.value : '';
      var rentValue = rent ? (parseInt(digitsOnly(rent.value), 10) || 0) : 0;

      var firstInvalid = null;
      if (name.length < 2) { setFieldError('tenantName', 'tenant.errName'); firstInvalid = nameEl; }
      if (!validIvorianPhone(phone)) { setFieldError('tenantPhone', 'tenant.errPhone'); if (!firstInvalid) { firstInvalid = phoneEl; } }
      if (!propertyValue) { setFieldError('tenantProperty', 'tenant.errProperty'); if (!firstInvalid) { firstInvalid = propertyEl; } }
      if (!start) { setFieldError('tenantStart', 'tenant.errStart'); if (!firstInvalid) { firstInvalid = startEl; } }
      if (!(rentValue > 0)) { setFieldError('tenantRent', 'tenant.errRent'); if (!firstInvalid) { firstInvalid = rent; } }
      if (firstInvalid) { firstInvalid.focus(); return; }

      var parts = propertyValue.split('::');
      var property = MANAGED_BY_ID[parts[0]];
      var label = property ? (property.name || '') : '';
      if (property && parts[1]) {
        var unit = managedUnits(property).filter(function (item) { return item.id === parts[1]; })[0];
        if (unit) { label += ' — ' + (unit.name || ''); }
      }

      var list = loadTenants();
      list.unshift({
        id: 't-' + Date.now(),
        name: name,
        phone: '+225 ' + phone,
        propertyId: parts[0],
        propertyLabel: label,
        commune: (property && property.commune) || '',
        start: start,
        end: end,
        rent: rentValue
      });
      writeJson(TENANTS_KEY, list);
      renderTenants();
      closeModal();
      toast(t('tenant.saved', { name: name }));
    });
  }

  function renderTenants() {
    var list = loadTenants();
    var container = $('#tenantList');
    var head = $('#tenantHead');
    var summary = $('#tenantSummary');
    if (!container || !head) { return; }

    head.hidden = list.length === 0;
    container.hidden = list.length === 0;

    var total = 0;
    container.innerHTML = list.map(function (tenant) {
      var rent = parseInt(tenant.rent, 10) || 0;
      total += rent;
      return '<div class="panel-row">' +
        '<span class="pr-icon" aria-hidden="true"><i class="fa-solid fa-user-check"></i></span>' +
        '<div class="pr-main"><strong>' + escapeHtml(tenant.name || '') + '</strong>' +
          '<span>' + escapeHtml((tenant.propertyLabel || '') + ' · ' + (tenant.phone || '')) + '</span>' +
          (tenant.start
            ? '<span class="tenant-lease-dates">' + escapeHtml(tenant.end
                ? t('tenant.lease.dates', { start: shortDate(tenant.start), end: shortDate(tenant.end) })
                : t('tenant.lease.openEnd', { start: shortDate(tenant.start) })) + '</span>'
            : '') +
          leaseBadgeHtml(tenant) +
        '</div>' +
        '<span class="unit-price">' + escapeHtml(formatFcfa(rent)) + '</span>' +
        '<button type="button" class="btn btn-ghost btn-mini" data-tenant-remove="' + escapeHtml(tenant.id) + '">' +
          escapeHtml(t('tenant.remove')) + '</button>' +
      '</div>';
    }).join('');

    if (summary) {
      summary.textContent = list.length === 1
        ? t('tenant.summaryOne', { rent: formatFcfa(total) })
        : t('tenant.summary', { count: list.length, rent: formatFcfa(total) });
    }
  }

  /* Actions déléguées des vues interactives. */
  document.addEventListener('click', function (event) {
    var boost = event.target.closest('[data-boost]');
    if (boost) { boostModal(boost.getAttribute('data-boost')); return; }

    if (event.target.closest('[data-wallet-topup]')) { walletTopupModal(); return; }

    var connect = event.target.closest('[data-pay-connect]');
    if (connect) { togglePayMethod(connect.getAttribute('data-pay-connect')); return; }

    if (event.target.closest('[data-card-add]')) { cardModal(); return; }

    if (event.target.closest('[data-open-tenant]')) { addTenantModal(); return; }

    var removeTenant = event.target.closest('[data-tenant-remove]');
    if (removeTenant) {
      var tenantId = removeTenant.getAttribute('data-tenant-remove');
      writeJson(TENANTS_KEY, loadTenants().filter(function (tenant) { return tenant.id !== tenantId; }));
      renderTenants();
      toast(t('tenant.removed'));
    }
  });

  /* ============================================================
     13ter. GESTION : SUIVI DES LOYERS & MAINTENANCE + PIED DE PAGE
     Matrice de recouvrement (12 mois), tickets de maintenance et
     modales Contact / Conditions / Confidentialité.
     ============================================================ */
  var LEDGER_KEY = 'immo-ledger';
  var TICKETS_KEY = 'immo-tickets';
  /* TODO API PHP/MySQL : remplacer ces clés localStorage par GET/POST /api/expenses
     et /api/receipts (les fonctions loadExpenses/saveReceipt resteront inchangées). */
  var EXPENSES_KEY = 'immo_expenses';
  var RECEIPTS_KEY = 'immo-receipts';

  /* Locataires de démonstration (premier lancement uniquement). */
  var DEMO_TENANTS = [
    { id: 'demo-t1', name: 'Fatou Diallo', phone: '+225 07 08 45 12 90', propertyId: 'p1', propertyLabel: 'Résidence Les Palmiers — Appartement 201', commune: 'Cocody', start: '2025-02-01', end: '2026-12-31', rent: 260000, demo: true },
    { id: 'demo-t2', name: 'Awa Koné', phone: '+225 05 66 21 08 44', propertyId: 'p4', propertyLabel: 'Duplex Zone 4 — Duplex A', commune: 'Marcory', start: '2025-06-01', end: '2027-05-31', rent: 600000, demo: true },
    { id: 'demo-t3', name: 'Yao Kouassi', phone: '+225 01 02 33 44 55', propertyId: 'p3', propertyLabel: 'Immeuble Le Plateau — Bureau 201', commune: 'Plateau', start: '2024-09-01', end: '2026-10-31', rent: 850000, demo: true },
    { id: 'demo-t4', name: 'Agence Ivoire Immo', phone: '+225 27 20 30 40 50', propertyId: 'p3', propertyLabel: 'Immeuble Le Plateau — Local commercial', commune: 'Plateau', start: '2025-01-01', end: '2027-01-31', rent: 650000, demo: true },
    { id: 'demo-t5', name: 'Mariam Traoré', phone: '+225 07 77 88 99 00', propertyId: 'p1', propertyLabel: 'Résidence Les Palmiers — Studio 301', commune: 'Cocody', start: '2025-03-01', end: '2026-11-30', rent: 150000, demo: true }
  ];

  /* Tickets de maintenance de démonstration. */
  var DEMO_TICKETS = [
    { id: 'demo-k1', title: tx('Climatisation en panne', 'Air conditioning down'), propertyId: 'p1', propertyLabel: 'Résidence Les Palmiers — Appartement 201', commune: 'Cocody', priority: 'urgent', date: '2026-11-12', status: 'open', description: '', demo: true },
    { id: 'demo-k2', title: tx('Fuite de plomberie', 'Plumbing leak'), propertyId: 'p4', propertyLabel: 'Duplex Zone 4 — Duplex A', commune: 'Marcory', priority: 'normal', date: '2026-11-09', status: 'progress', description: '', demo: true },
    { id: 'demo-k3', title: tx('Vérification du moteur du portail', 'Gate motor check'), propertyId: 'p3', propertyLabel: 'Immeuble Le Plateau — Bureau 201', commune: 'Plateau', priority: 'low', date: '2026-11-05', status: 'resolved', description: '', demo: true }
  ];

  /* Dépenses de démonstration (premier lancement uniquement). */
  var DEMO_EXPENSES = [
    { id: 'demo-e1', propertyId: 'p1', propertyLabel: 'Résidence Les Palmiers', commune: 'Cocody', category: 'maintenance', amount: 85000, date: '2026-11-05', description: 'Réparation climatiseur — Appartement 201', descriptionEn: 'Air conditioner repair — Apartment 201', demo: true },
    { id: 'demo-e2', propertyId: 'p4', propertyLabel: 'Duplex Zone 4', commune: 'Marcory', category: 'utilities', amount: 124500, date: '2026-11-02', description: 'Facture CIE — électricité du mois', descriptionEn: 'CIE bill — monthly electricity', demo: true },
    { id: 'demo-e3', propertyId: 'p3', propertyLabel: 'Immeuble Le Plateau', commune: 'Plateau', category: 'security', amount: 150000, date: '2026-10-28', description: 'Gardien et nettoyage des parties communes', descriptionEn: 'Security guard and common-area cleaning', demo: true }
  ];

  function ensureManageSeed() {
    if (store.get(TENANTS_KEY) === null) { writeJson(TENANTS_KEY, DEMO_TENANTS); }
    if (store.get(TICKETS_KEY) === null) { writeJson(TICKETS_KEY, DEMO_TICKETS); }
    if (store.get(EXPENSES_KEY) === null) { writeJson(EXPENSES_KEY, DEMO_EXPENSES); }

    /* Migration douce : ajoute une échéance aux locataires de démo déjà enregistrés. */
    if (store.get(TENANTS_KEY) !== null) {
      var saved = loadTenants();
      var changed = false;
      saved.forEach(function (tenant) {
        var demo = DEMO_TENANTS.filter(function (item) { return item.id === tenant.id; })[0];
        if (demo && !tenant.end) { tenant.end = demo.end; changed = true; }
      });
      if (changed) { writeJson(TENANTS_KEY, saved); }
    }
  }

  /* ---------- Sous-onglets de la vue Gestion ---------- */
  function manageTab(name) {
    var target = name || 'properties';
    $$('[data-manage-tab-btn]').forEach(function (button) {
      var active = button.getAttribute('data-manage-tab-btn') === target;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    $$('[data-manage-tab]').forEach(function (panel) {
      var active = panel.getAttribute('data-manage-tab') === target;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
    if (target === 'ledger') { renderLedger(); }
    if (target === 'maintenance') { renderTickets(); }
    if (target === 'expenses') { renderExpenses(); }
    if (target === 'kyc') { renderKYCAdmin(); }
  }

  /* ---------- Résolution d'un bien / unité ---------- */
  function resolvePropertyValue(value) {
    var parts = String(value || '').split('::');
    var property = MANAGED_BY_ID[parts[0]];
    if (!property) { return null; }
    var label = property.name || '';
    if (parts[1]) {
      var unit = managedUnits(property).filter(function (item) { return item.id === parts[1]; })[0];
      if (unit) { label += ' — ' + (unit.name || ''); }
    }
    return { propertyId: parts[0], label: label, commune: property.commune || '' };
  }

  function tenantCommune(tenant) {
    if (tenant.commune) { return tenant.commune; }
    var property = MANAGED_BY_ID[tenant.propertyId];
    return property ? (property.commune || '') : '';
  }

  /* ---------- Suivi des loyers : matrice 12 mois ---------- */
  function loadLedger() {
    var all = readJson(LEDGER_KEY, {});
    return (all && typeof all === 'object') ? all : {};
  }

  function ledgerDefault(tenant, month) {
    var currentMonth = new Date().getMonth();
    if (month > currentMonth) { return ''; }
    var rent = parseInt(tenant.rent, 10) || 0;
    var seed = (month * 13 + (rent % 7) + String(tenant.name || '').length) % 10;
    if (seed < 7) { return 'paid'; }
    if (seed < 9) { return 'pending'; }
    return 'overdue';
  }

  function ledgerStatus(tenant, month) {
    var entry = loadLedger()[tenant.id];
    if (entry && entry[month] !== undefined) { return entry[month]; }
    return ledgerDefault(tenant, month);
  }

  function setLedgerStatus(tenantId, month, status) {
    var all = loadLedger();
    if (!all[tenantId] || typeof all[tenantId] !== 'object') { all[tenantId] = {}; }
    all[tenantId][month] = status;
    writeJson(LEDGER_KEY, all);
  }

  var LEDGER_CYCLE = { paid: 'pending', pending: 'overdue', overdue: '', '': 'paid' };

  function ledgerIcon(status) {
    if (status === 'paid') { return 'check'; }
    if (status === 'pending') { return 'clock'; }
    if (status === 'overdue') { return 'exclamation'; }
    return 'minus';
  }

  function ledgerStatusLabel(status) {
    return status ? t('ledger.' + status) : t('ledger.none');
  }

  function ledgerTotals(tenants) {
    var collected = 0;
    var due = 0;
    tenants.forEach(function (tenant) {
      var rent = parseInt(tenant.rent, 10) || 0;
      for (var month = 0; month < 12; month += 1) {
        var status = ledgerStatus(tenant, month);
        if (status === 'paid') { collected += rent; }
        else if (status === 'pending' || status === 'overdue') { due += rent; }
      }
    });
    var rate = (collected + due) > 0 ? Math.round((collected / (collected + due)) * 100) : 0;
    return { collected: collected, due: due, rate: rate };
  }

  function ledgerKpisHtml(totals) {
    return '<div class="ledger-kpi is-collected"><span>' + escapeHtml(t('ledger.kpi.collected')) + '</span>' +
        '<strong>' + escapeHtml(formatFcfa(totals.collected)) + '</strong></div>' +
      '<div class="ledger-kpi is-due"><span>' + escapeHtml(t('ledger.kpi.due')) + '</span>' +
        '<strong>' + escapeHtml(formatFcfa(totals.due)) + '</strong></div>' +
      '<div class="ledger-kpi is-rate"><span>' + escapeHtml(t('ledger.kpi.rate')) + '</span>' +
        '<strong>' + totals.rate + ' %</strong></div>';
  }

  function updateLedgerKpis() {
    var kpis = $('#ledgerKpis');
    if (!kpis) { return; }
    kpis.innerHTML = ledgerKpisHtml(ledgerTotals(loadTenants()));
  }

  function ledgerCellHtml(tenant, month) {
    var status = ledgerStatus(tenant, month);
    var cls = status ? 'is-' + status : 'is-none';
    var label = ledgerStatusLabel(status);
    /* Une seule icône de statut par case : la quittance est ouverte depuis
       la pastille « Quittance » de la colonne TENANT (voir renderLedger). */
    return '<td class="ledger-cell-wrap">' +
      '<button type="button" class="ledger-cell ' + cls + '" data-ledger-cell="' + escapeHtml(tenant.id) + '"' +
        ' data-ledger-month="' + month + '"' +
        ' aria-label="' + escapeHtml(t('ledger.cellLabel', { tenant: tenant.name, month: t('month.' + month), status: label })) + '"' +
        ' title="' + escapeHtml(label) + '">' +
        '<i class="fa-solid fa-' + ledgerIcon(status) + '" aria-hidden="true"></i>' +
      '</button></td>';
  }

  function renderLedger() {
    var headRow = $('#ledgerHeadRow');
    var body = $('#ledgerBody');
    if (!headRow || !body) { return; }

    var tenants = loadTenants();
    var empty = $('#ledgerEmpty');
    var wrap = $('#ledgerScroll');
    var kpis = $('#ledgerKpis');

    var head = '<th class="ledger-tenant-col" scope="col">' + escapeHtml(t('ledger.colTenant')) + '</th>';
    for (var month = 0; month < 12; month += 1) {
      head += '<th scope="col">' + escapeHtml(t('month.' + month)) + '</th>';
    }
    headRow.innerHTML = head;

    if (!tenants.length) {
      body.innerHTML = '';
      if (empty) { empty.hidden = false; }
      if (wrap) { wrap.hidden = true; }
      if (kpis) { kpis.innerHTML = ''; }
      return;
    }
    if (empty) { empty.hidden = true; }
    if (wrap) { wrap.hidden = false; }

    body.innerHTML = tenants.map(function (tenant) {
      var rent = parseInt(tenant.rent, 10) || 0;
      var commune = tenantCommune(tenant);
      var cells = '';
      var latestPaid = -1;
      for (var m = 0; m < 12; m += 1) {
        cells += ledgerCellHtml(tenant, m);
        /* Dernier mois payé : la pastille ouvre sa quittance officielle. */
        if (ledgerStatus(tenant, m) === 'paid') { latestPaid = m; }
      }

      var receiptPill = '';
      if (latestPaid >= 0) {
        var receiptLabel = t('ledger.receiptLabel', {
          tenant: tenant.name,
          month: t('month.' + latestPaid)
        });
        receiptPill =
          '<button type="button" class="tenant-receipt-btn" data-receipt="' + escapeHtml(tenant.id) + '"' +
            ' data-receipt-month="' + latestPaid + '"' +
            ' aria-label="' + escapeHtml(receiptLabel) + '" title="' + escapeHtml(receiptLabel) + '">' +
            '<i class="fa-solid fa-receipt" aria-hidden="true"></i>' +
            '<span>' + escapeHtml(t('ledger.receipt')) + '</span>' +
          '</button>';
      }

      return '<tr>' +
        '<th class="ledger-tenant-col" scope="row">' +
          '<span class="ledger-name">' + escapeHtml(tenant.name || '') + '</span>' +
          '<span class="ledger-sub">' + escapeHtml(tenant.propertyLabel || '') + (commune ? ' · ' + escapeHtml(commune) : '') + '</span>' +
          '<span class="ledger-rent">' + escapeHtml(formatFcfa(rent)) + '</span>' +
          (leaseStatus(tenant)
            ? '<span class="ledger-lease" title="' + escapeHtml(leaseStatusLabel(leaseStatus(tenant))) + '">' +
                leaseBadgeHtml(tenant, true) + '</span>'
            : '') +
          receiptPill +
        '</th>' + cells +
      '</tr>';
    }).join('');

    updateLedgerKpis();
  }

  function cycleLedgerCell(button) {
    var tenantId = button.getAttribute('data-ledger-cell');
    var month = parseInt(button.getAttribute('data-ledger-month'), 10);
    if (isNaN(month)) { return; }
    var tenant = loadTenants().filter(function (item) { return item.id === tenantId; })[0];
    if (!tenant) { return; }

    var next = LEDGER_CYCLE[ledgerStatus(tenant, month)];
    if (next === undefined) { next = 'paid'; }
    setLedgerStatus(tenantId, month, next);

    /* Reconstruit la matrice pour synchroniser la pastille « Quittance » du
       locataire, en conservant le défilement horizontal (JAN → DEC). */
    var scrollWrap = $('#ledgerScroll');
    var scrollLeft = scrollWrap ? scrollWrap.scrollLeft : 0;
    renderLedger();
    if (scrollWrap) { scrollWrap.scrollLeft = scrollLeft; }
  }

  /* ---------- Quittance de loyer (document imprimable) ----------
     TODO API PHP/MySQL : POST /api/receipts renverra la référence officielle
     et l'historique ; localStorage sert uniquement de démonstration. */
  var currentReceipt = null;
  var currentTxnReceiptId = null;

  function receiptPaymentMethod(tenant, month) {
    var methods = ['mobile', 'wallet', 'cash'];
    var seed = String(tenant.id || '') + '::' + month;
    var hash = 0;
    for (var i = 0; i < seed.length; i += 1) { hash = (hash * 31 + seed.charCodeAt(i)) % 997; }
    return methods[hash % methods.length];
  }

  function receiptRecord(tenant, month) {
    var all = readJson(RECEIPTS_KEY, {});
    if (!all || typeof all !== 'object') { all = {}; }
    var key = tenant.id + '::' + month;
    if (!all[key]) {
      var now = new Date();
      var year = now.getFullYear();
      var sequence = String(41 + Object.keys(all).length).padStart(4, '0');
      all[key] = { ref: 'QUIT-' + year + '-' + sequence, issuedAt: now.toISOString().slice(0, 10) };
      writeJson(RECEIPTS_KEY, all);
    }
    return all[key];
  }

  function receiptRow(label, value) {
    return '<div class="receipt-row"><span>' + escapeHtml(label) + '</span><strong>' + escapeHtml(value) + '</strong></div>';
  }

  function openReceiptModal(tenantId, month) {
    var tenant = loadTenants().filter(function (item) { return item.id === tenantId; })[0];
    if (!tenant) { return; }
    if (ledgerStatus(tenant, month) !== 'paid') { toast(t('ledger.pending')); return; }

    var record = receiptRecord(tenant, month);
    var method = receiptPaymentMethod(tenant, month);
    var methodLabel = t('receipt.method.' + method);
    var commune = tenantCommune(tenant);
    var place = commune ? commune + ' · ' + (tenant.city || 'Abidjan') : 'Abidjan';
    var period = t('month.' + month) + ' ' + new Date().getFullYear();
    var amount = parseInt(tenant.rent, 10) || 0;

    var summary = [
      'IMMO-WORLD — ' + t('receipt.title'),
      t('receipt.ref') + ' : ' + record.ref,
      t('receipt.issueDate') + ' : ' + shortDate(record.issuedAt),
      t('receipt.tenant') + ' : ' + tenant.name,
      t('receipt.property') + ' : ' + (tenant.propertyLabel || ''),
      t('receipt.commune') + ' : ' + place,
      t('receipt.period') + ' : ' + period,
      t('receipt.amount') + ' : ' + formatFcfa(amount),
      t('receipt.method') + ' : ' + methodLabel,
      t('receipt.stamp')
    ].join('\n');
    currentTxnReceiptId = null;
    currentReceipt = { tenantId: tenantId, month: month, summary: summary };

    var html =
      '<div class="receipt-doc" id="receiptDoc">' +
        '<header class="receipt-head">' +
          '<div class="receipt-brand">' +
            '<span class="receipt-mark" aria-hidden="true"><i class="fa-solid fa-building-columns"></i></span>' +
            '<div><strong>IMMO-WORLD</strong><small>' + escapeHtml(t('brand.tagline')) + '</small></div>' +
          '</div>' +
          '<div class="receipt-head-title"><span>' + escapeHtml(t('receipt.title')) + '</span>' +
            '<small>' + escapeHtml(record.ref) + '</small></div>' +
        '</header>' +
        '<div class="receipt-meta">' +
          receiptRow(t('receipt.ref'), record.ref) +
          receiptRow(t('receipt.issueDate'), shortDate(record.issuedAt)) +
        '</div>' +
        '<div class="receipt-parties">' +
          '<section class="receipt-party">' +
            '<h4>' + escapeHtml(t('receipt.issuer')) + '</h4>' +
            '<p><strong>' + escapeHtml(t('receipt.agency')) + '</strong><br>' +
              escapeHtml(t('receipt.agencyAddress')) + '<br>' + escapeHtml(t('receipt.agencyContact')) + '</p>' +
          '</section>' +
          '<section class="receipt-party">' +
            '<h4>' + escapeHtml(t('receipt.tenant')) + '</h4>' +
            '<p><strong>' + escapeHtml(tenant.name || '') + '</strong><br>' +
              escapeHtml(t('receipt.phone')) + ' : ' + escapeHtml(tenant.phone || '') + '</p>' +
          '</section>' +
        '</div>' +
        '<div class="receipt-details">' +
          receiptRow(t('receipt.property'), tenant.propertyLabel || '') +
          receiptRow(t('receipt.commune'), place) +
          receiptRow(t('receipt.period'), period) +
          '<div class="receipt-row"><span>' + escapeHtml(t('receipt.method')) + '</span>' +
            '<strong><span class="receipt-method is-' + method + '">' + escapeHtml(methodLabel) + '</span></strong></div>' +
        '</div>' +
        '<div class="receipt-total"><span>' + escapeHtml(t('receipt.amount')) + '</span>' +
          '<strong>' + escapeHtml(formatFcfa(amount)) + '</strong></div>' +
        '<div class="receipt-stamp"><i class="fa-solid fa-stamp" aria-hidden="true"></i> ' +
          escapeHtml(t('receipt.stamp')) + '</div>' +
        '<p class="receipt-footer">' + escapeHtml(t('receipt.footer')) + '</p>' +
      '</div>' +
      '<div class="modal-actions receipt-actions">' +
        '<button type="button" class="btn btn-ghost" data-receipt-copy>' +
          '<i class="fa-solid fa-copy" aria-hidden="true"></i> ' + escapeHtml(t('receipt.copy')) + '</button>' +
        '<button type="button" class="btn btn-orange" data-receipt-print>' +
          '<i class="fa-solid fa-print" aria-hidden="true"></i> ' + escapeHtml(t('receipt.print')) + '</button>' +
      '</div>';

    openModal(t('receipt.title'), t('receipt.sub'), html, { wide: true });
  }

  function printReceipt() {
    document.body.classList.add('printing-receipt');
    var cleanup = function () {
      document.body.classList.remove('printing-receipt');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    try {
      var result = window.print();
      if (result && typeof result.then === 'function') { result.then(cleanup, cleanup); }
    } catch (error) { cleanup(); }
  }

  function copyReceiptSummary() {
    if (!currentReceipt) { return; }
    var text = currentReceipt.summary;
    var done = function () { toast(t('receipt.copied')); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { legacyCopy(text, done); });
    } else { legacyCopy(text, done); }
  }

  function legacyCopy(text, done) {
    var helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    try { document.execCommand('copy'); } catch (error) { /* ignoré */ }
    helper.remove();
    done();
  }

  /* ---------- Dépenses & flux de trésorerie net ----------
     TODO API PHP/MySQL : GET /api/expenses, POST /api/expenses,
     DELETE /api/expenses/{id} ; le calcul reste identique côté client. */
  function loadExpenses() {
    var list = readJson(EXPENSES_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  function expenseDescription(expense) {
    if (currentLang === 'en' && expense.descriptionEn) { return expense.descriptionEn; }
    return expense.description || '';
  }

  function expensePropertyOptions() {
    return MANAGED.map(function (property) {
      var label = (property.name || '') + (property.commune ? ' · ' + property.commune : '');
      return '<option value="' + escapeHtml(property.id) + '">' + escapeHtml(label) + '</option>';
    }).join('');
  }

  function expenseTotals() {
    var collected = ledgerTotals(loadTenants()).collected;
    var expenses = loadExpenses().reduce(function (sum, item) {
      return sum + (parseInt(item.amount, 10) || 0);
    }, 0);
    return { collected: collected, expenses: expenses, net: collected - expenses };
  }

  function renderExpenses() {
    var kpis = $('#expenseKpis');
    var list = $('#expenseList');
    var summary = $('#expenseSummary');
    var empty = $('#expenseEmpty');
    if (!kpis || !list) { return; }

    var totals = expenseTotals();
    kpis.innerHTML =
      '<div class="ledger-kpi is-collected"><span>' + escapeHtml(t('exp.kpi.collected')) + '</span>' +
        '<strong>' + escapeHtml(formatFcfa(totals.collected)) + '</strong></div>' +
      '<div class="ledger-kpi is-due"><span>' + escapeHtml(t('exp.kpi.expenses')) + '</span>' +
        '<strong>' + escapeHtml(formatFcfa(totals.expenses)) + '</strong></div>' +
      '<div class="ledger-kpi is-rate expense-net' + (totals.net < 0 ? ' is-negative' : '') + '">' +
        '<span>' + escapeHtml(t('exp.kpi.net')) + '</span>' +
        '<strong>' + escapeHtml(formatFcfa(totals.net)) + '</strong></div>';

    var expenses = loadExpenses();
    if (!expenses.length) {
      list.innerHTML = '';
      if (empty) { empty.hidden = false; }
      if (summary) { summary.textContent = ''; }
      return;
    }
    if (empty) { empty.hidden = true; }

    var head = '<div class="expense-row expense-row-head" aria-hidden="true">' +
      '<span>' + escapeHtml(t('exp.col.date')) + '</span>' +
      '<span>' + escapeHtml(t('exp.col.property')) + '</span>' +
      '<span>' + escapeHtml(t('exp.col.category')) + '</span>' +
      '<span>' + escapeHtml(t('exp.col.description')) + '</span>' +
      '<span>' + escapeHtml(t('exp.col.amount')) + '</span>' +
      '<span>' + escapeHtml(t('exp.col.action')) + '</span>' +
    '</div>';

    list.innerHTML = head + expenses.map(function (expense) {
      var category = expense.category || 'other';
      return '<div class="expense-row">' +
        '<span data-label="' + escapeHtml(t('exp.col.date')) + '">' + escapeHtml(shortDate(expense.date)) + '</span>' +
        '<span data-label="' + escapeHtml(t('exp.col.property')) + '">' + escapeHtml(expense.propertyLabel || '') + '</span>' +
        '<span data-label="' + escapeHtml(t('exp.col.category')) + '">' +
          '<span class="expense-cat is-' + category + '">' + escapeHtml(t('exp.cat.' + category)) + '</span></span>' +
        '<span data-label="' + escapeHtml(t('exp.col.description')) + '">' + escapeHtml(expenseDescription(expense)) + '</span>' +
        '<span data-label="' + escapeHtml(t('exp.col.amount')) + '" class="expense-amount">' +
          escapeHtml(formatFcfa(expense.amount)) + '</span>' +
        '<button type="button" class="expense-delete" data-expense-delete="' + escapeHtml(expense.id) + '"' +
          ' aria-label="' + escapeHtml(t('exp.delete')) + '" title="' + escapeHtml(t('exp.delete')) + '">' +
          '<i class="fa-solid fa-trash-can" aria-hidden="true"></i></button>' +
      '</div>';
    }).join('');

    if (summary) {
      summary.textContent = expenses.length === 1
        ? t('exp.summaryOne', { total: formatFcfa(totals.expenses) })
        : t('exp.summary', { count: expenses.length, total: formatFcfa(totals.expenses) });
    }
  }

  function toggleExpenseForm(button) {
    var form = $('#expenseForm');
    if (!form) { return; }
    var opening = form.hidden;
    form.hidden = !opening;
    $$('[data-toggle-expense-form]').forEach(function (trigger) {
      trigger.setAttribute('aria-expanded', opening ? 'true' : 'false');
    });
    if (opening) {
      var select = $('#expenseProperty');
      if (select) {
        var placeholder = select.querySelector('option');
        select.innerHTML = '';
        if (placeholder) { select.appendChild(placeholder); }
        select.insertAdjacentHTML('beforeend', expensePropertyOptions());
      }
      var date = $('#expenseDate');
      if (date && !date.value) { date.value = new Date().toISOString().slice(0, 10); }
      if (select) { select.focus(); }
    }
  }

  function saveExpense(event) {
    event.preventDefault();
    var propertyEl = $('#expenseProperty');
    var categoryEl = $('#expenseCategory');
    var amountEl = $('#expenseAmount');
    var dateEl = $('#expenseDate');
    var descEl = $('#expenseDesc');

    var propertyValue = propertyEl ? propertyEl.value : '';
    var amount = amountEl ? (parseInt(digitsOnly(amountEl.value), 10) || 0) : 0;
    var date = dateEl ? dateEl.value : '';
    var firstInvalid = null;

    ['expenseProperty', 'expenseAmount', 'expenseDate'].forEach(clearFieldState);
    if (!propertyValue) { setFieldError('expenseProperty', 'exp.err.property'); firstInvalid = propertyEl; }
    if (!(amount > 0)) { setFieldError('expenseAmount', 'exp.err.amount'); if (!firstInvalid) { firstInvalid = amountEl; } }
    if (!date) { setFieldError('expenseDate', 'exp.err.date'); if (!firstInvalid) { firstInvalid = dateEl; } }
    if (firstInvalid) { firstInvalid.focus(); return; }

    var property = MANAGED_BY_ID[propertyValue];
    var list = loadExpenses();
    list.unshift({
      id: 'e-' + Date.now(),
      propertyId: propertyValue,
      propertyLabel: property ? (property.name || '') : '',
      commune: property ? (property.commune || '') : '',
      category: categoryEl ? categoryEl.value : 'other',
      amount: amount,
      date: date,
      description: descEl ? descEl.value.trim() : '',
      descriptionEn: ''
    });
    writeJson(EXPENSES_KEY, list);
    renderExpenses();
    toggleExpenseForm(null);
    toast(t('exp.saved'));
  }

  /* ---------- Maintenance : tickets ---------- */
  function loadTickets() {
    var list = readJson(TICKETS_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  var TICKET_CYCLE = { open: 'progress', progress: 'resolved', resolved: 'open' };
  var TICKET_ICON = { open: 'circle-exclamation', progress: 'gears', resolved: 'circle-check' };

  function ticketDateLabel(iso) {
    if (!iso) { return ''; }
    var date = new Date(iso);
    if (isNaN(date.getTime())) { return iso; }
    return date.getDate() + ' ' + t('month.' + date.getMonth()) + ' ' + date.getFullYear();
  }

  function renderTickets() {
    var list = $('#ticketList');
    if (!list) { return; }
    var empty = $('#ticketEmpty');
    var summary = $('#ticketSummary');
    var tickets = loadTickets();

    if (!tickets.length) {
      list.innerHTML = '';
      if (empty) { empty.hidden = false; }
      if (summary) { summary.textContent = ''; }
      return;
    }
    if (empty) { empty.hidden = true; }

    list.innerHTML = tickets.map(function (ticket) {
      var priority = ticket.priority || 'normal';
      var status = ticket.status || 'open';
      var meta = [ticket.propertyLabel, ticket.commune, ticketDateLabel(ticket.date)].filter(Boolean).join(' · ');
      return '<article class="ticket-card is-' + priority + '">' +
        '<span class="ticket-priority is-' + priority + '">' + escapeHtml(t('maint.priority.' + priority)) + '</span>' +
        '<div class="ticket-main">' +
          '<strong>' + escapeHtml(ticket.title || '') + '</strong>' +
          '<span>' + escapeHtml(meta) + '</span>' +
          (ticket.description ? '<p>' + escapeHtml(ticket.description) + '</p>' : '') +
        '</div>' +
        '<button type="button" class="status-chip ticket-status is-' + status + '" data-ticket-cycle="' + escapeHtml(ticket.id) + '">' +
          '<i class="fa-solid fa-' + (TICKET_ICON[status] || 'circle') + '" aria-hidden="true"></i> ' +
          escapeHtml(t('maint.status.' + status)) +
        '</button>' +
      '</article>';
    }).join('');

    if (summary) {
      var urgent = tickets.filter(function (ticket) { return (ticket.priority || 'normal') === 'urgent'; }).length;
      summary.textContent = tickets.length === 1
        ? t('maint.summaryOne', { urgent: urgent })
        : t('maint.summary', { count: tickets.length, urgent: urgent });
    }
  }

  function cycleTicket(id) {
    var list = loadTickets();
    list.forEach(function (ticket) {
      if (ticket.id === id) { ticket.status = TICKET_CYCLE[ticket.status] || 'open'; }
    });
    writeJson(TICKETS_KEY, list);
    renderTickets();
  }

  function newTicketModal() {
    if (!MANAGED.length) { toast(t('tenant.none')); return; }

    openModal(
      t('maint.form.title'),
      t('maint.form.sub'),
      '<form class="stack" id="ticketForm">' +
        '<label class="field">' +
          '<span>' + escapeHtml(t('maint.form.issue')) + '</span>' +
          '<input type="text" id="ticketIssue" placeholder="' + escapeHtml(t('maint.form.issuePh')) + '">' +
          '<em class="field-error" data-error-for="ticketIssue" hidden></em>' +
        '</label>' +
        '<label class="field">' +
          '<span>' + escapeHtml(t('maint.form.property')) + '</span>' +
          '<select id="ticketProperty">' +
            '<option value="">' + escapeHtml(t('maint.form.propertyPh')) + '</option>' + tenantOptions() +
          '</select>' +
          '<em class="field-error" data-error-for="ticketProperty" hidden></em>' +
        '</label>' +
        '<div class="add-grid">' +
          '<label class="field">' +
            '<span>' + escapeHtml(t('maint.form.priority')) + '</span>' +
            '<select id="ticketPriority">' +
              '<option value="urgent">' + escapeHtml(t('maint.priority.urgent')) + '</option>' +
              '<option value="normal" selected>' + escapeHtml(t('maint.priority.normal')) + '</option>' +
              '<option value="low">' + escapeHtml(t('maint.priority.low')) + '</option>' +
            '</select>' +
          '</label>' +
          '<label class="field">' +
            '<span>' + escapeHtml(t('maint.form.date')) + '</span>' +
            '<input type="date" id="ticketDate">' +
            '<em class="field-error" data-error-for="ticketDate" hidden></em>' +
          '</label>' +
        '</div>' +
        '<label class="field">' +
          '<span>' + escapeHtml(t('maint.form.desc')) + '</span>' +
          '<textarea id="ticketDesc" rows="2" placeholder="' + escapeHtml(t('maint.form.descPh')) + '"></textarea>' +
        '</label>' +
        '<div class="modal-actions">' +
          '<button type="button" class="btn btn-ghost" data-close-modal>' + escapeHtml(t('modal.cancel')) + '</button>' +
          '<button type="submit" class="btn btn-orange">' + escapeHtml(t('maint.form.submit')) + '</button>' +
        '</div>' +
      '</form>'
    );

    var dateEl = $('#ticketDate');
    if (dateEl && !dateEl.value) { dateEl.value = new Date().toISOString().slice(0, 10); }

    ['ticketIssue', 'ticketProperty', 'ticketDate'].forEach(function (id) {
      var field = document.getElementById(id);
      if (!field) { return; }
      field.addEventListener('input', function () { clearFieldState(id); });
      field.addEventListener('change', function () { clearFieldState(id); });
    });

    var form = $('#ticketForm');
    if (!form) { return; }
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var issueEl = $('#ticketIssue');
      var propertyEl = $('#ticketProperty');
      var priorityEl = $('#ticketPriority');
      var descEl = $('#ticketDesc');

      var issue = issueEl ? issueEl.value.trim() : '';
      var propertyValue = propertyEl ? propertyEl.value : '';
      var date = dateEl ? dateEl.value : '';

      var firstInvalid = null;
      if (issue.length < 3) { setFieldError('ticketIssue', 'maint.errIssue'); firstInvalid = issueEl; }
      if (!propertyValue) { setFieldError('ticketProperty', 'maint.errProperty'); if (!firstInvalid) { firstInvalid = propertyEl; } }
      if (!date) { setFieldError('ticketDate', 'maint.errDate'); if (!firstInvalid) { firstInvalid = dateEl; } }
      if (firstInvalid) { firstInvalid.focus(); return; }

      var resolved = resolvePropertyValue(propertyValue);
      var list = loadTickets();
      list.unshift({
        id: 'k-' + Date.now(),
        title: issue,
        propertyId: resolved ? resolved.propertyId : '',
        propertyLabel: resolved ? resolved.label : '',
        commune: resolved ? resolved.commune : '',
        priority: priorityEl ? priorityEl.value : 'normal',
        date: date,
        status: 'open',
        description: descEl ? descEl.value.trim() : ''
      });
      writeJson(TICKETS_KEY, list);
      renderTickets();
      closeModal();
      toast(t('maint.saved', { issue: issue }));
    });
  }

  /* ---------- Pied de page : Contact / Conditions / Confidentialité ---------- */
  function contactModal() {
    openModal(
      t('footer.contactTitle'),
      t('footer.contactSub'),
      '<div class="contact-info">' +
        '<div class="contact-line"><span class="pr-icon" aria-hidden="true"><i class="fa-solid fa-location-dot"></i></span>' +
          '<div class="pr-main"><strong>' + escapeHtml(t('footer.hq')) + '</strong><span>' + escapeHtml(t('footer.hqValue')) + '</span></div></div>' +
        '<div class="contact-line"><span class="pr-icon" aria-hidden="true"><i class="fa-solid fa-headset"></i></span>' +
          '<div class="pr-main"><strong>' + escapeHtml(t('footer.phone')) + '</strong><span>+225 27 22 45 67 89</span></div></div>' +
        '<div class="contact-line"><span class="pr-icon" aria-hidden="true"><i class="fa-solid fa-envelope"></i></span>' +
          '<div class="pr-main"><strong>' + escapeHtml(t('footer.email')) + '</strong><span>contact@immo-world.ci</span></div></div>' +
        '<div class="contact-line"><span class="pr-icon" aria-hidden="true"><i class="fa-solid fa-clock"></i></span>' +
          '<div class="pr-main"><strong>' + escapeHtml(t('footer.hours')) + '</strong><span>' + escapeHtml(t('footer.hoursValue')) + '</span></div></div>' +
      '</div>' +
      '<form class="stack" id="contactForm">' +
        '<div class="field-label">' + escapeHtml(t('footer.form.title')) + '</div>' +
        '<label class="field">' +
          '<span>' + escapeHtml(t('footer.form.name')) + '</span>' +
          '<input type="text" id="contactName" placeholder="' + escapeHtml(t('footer.form.namePh')) + '">' +
          '<em class="field-error" data-error-for="contactName" hidden></em>' +
        '</label>' +
        '<label class="field">' +
          '<span>' + escapeHtml(t('footer.form.phone')) + '</span>' +
          phoneFieldHtml('contactPhone', '07 00 00 00 00') +
          '<em class="field-error" data-error-for="contactPhone" hidden></em>' +
        '</label>' +
        '<label class="field">' +
          '<span>' + escapeHtml(t('footer.form.message')) + '</span>' +
          '<textarea id="contactMessage" rows="3" placeholder="' + escapeHtml(t('footer.form.messagePh')) + '"></textarea>' +
          '<em class="field-error" data-error-for="contactMessage" hidden></em>' +
        '</label>' +
        '<div class="modal-actions">' +
          '<button type="button" class="btn btn-ghost" data-close-modal>' + escapeHtml(t('modal.cancel')) + '</button>' +
          '<button type="submit" class="btn btn-orange">' + escapeHtml(t('footer.form.submit')) + '</button>' +
        '</div>' +
      '</form>'
    );

    ['contactName', 'contactPhone', 'contactMessage'].forEach(function (id) {
      var field = document.getElementById(id);
      if (!field) { return; }
      field.addEventListener('input', function () { clearFieldState(id); });
    });

    var form = $('#contactForm');
    if (!form) { return; }
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var nameEl = $('#contactName');
      var phoneEl = $('#contactPhone');
      var messageEl = $('#contactMessage');

      var name = nameEl ? nameEl.value.trim() : '';
      var phone = phoneEl ? phoneEl.value.trim() : '';
      var message = messageEl ? messageEl.value.trim() : '';

      var firstInvalid = null;
      if (name.length < 2) { setFieldError('contactName', 'reg.errRequired'); firstInvalid = nameEl; }
      if (!validIvorianPhone(phone)) { setFieldError('contactPhone', 'reg.errPhone'); if (!firstInvalid) { firstInvalid = phoneEl; } }
      if (!message) { setFieldError('contactMessage', 'footer.errMessage'); if (!firstInvalid) { firstInvalid = messageEl; } }
      if (firstInvalid) { firstInvalid.focus(); return; }

      closeModal();
      toast(t('footer.sent'));
    });
  }

  function termsSections() {
    return [
      { h: tx('1. Objet du service', '1. Scope of service'),
        p: tx("IMMO-WORLD est une plateforme SaaS de gestion immobilière qui met en relation propriétaires, agences et locataires en Côte d'Ivoire. L'accès aux services implique l'acceptation pleine et entière des présentes conditions.",
             'IMMO-WORLD is a real estate SaaS platform connecting owners, agencies and tenants in Côte d\'Ivoire. Accessing the services implies full acceptance of these terms.') },
      { h: tx('2. Comptes & annonces', '2. Accounts & listings'),
        p: tx("L'utilisateur garantit l'exactitude des informations publiées (titres fonciers, loyers, disponibilité) et s'engage à ne publier que des biens qu'il est autorisé à commercialiser.",
             'Users warrant the accuracy of published information (land titles, rent, availability) and undertake to list only properties they are authorised to market.') },
      { h: tx('3. Paiements', '3. Payments'),
        p: tx("Les paiements (portefeuille IMMO-WORLD, Orange Money, MTN MoMo, Wave, carte bancaire) sont sécurisés. Les frais de service sont affichés avant toute transaction et les reçus sont archivés dans votre espace.",
             'Payments (IMMO-WORLD wallet, Orange Money, MTN MoMo, Wave, bank card) are secured. Service fees are shown before any transaction and receipts are archived in your account.') },
      { h: tx('4. Obligations des parties', '4. Obligations of the parties'),
        p: tx("Le bailleur respecte les baux signés et la réglementation ivoirienne sur les loyers. Le locataire règle le loyer aux échéances convenues et signale toute dégradation dans les délais.",
             'The landlord complies with signed leases and Ivorian rent regulations. The tenant pays rent when due and reports any damage in a timely manner.') },
      { h: tx('5. Responsabilité', '5. Liability'),
        p: tx("IMMO-WORLD agit comme intermédiaire technique et ne saurait être tenu responsable des litiges entre bailleurs et locataires au-delà de la mise en relation et du suivi des paiements.",
             'IMMO-WORLD acts as a technical intermediary and cannot be held liable for disputes between landlords and tenants beyond matching and payment tracking.') },
      { h: tx('6. Résiliation & droit applicable', '6. Termination & governing law'),
        p: tx("Le présent contrat est régi par le droit ivoirien. Tout litige relève de la compétence exclusive des tribunaux d'Abidjan. L'utilisateur peut clôturer son compte à tout moment.",
             'This agreement is governed by Ivorian law. Any dispute falls under the exclusive jurisdiction of the courts of Abidjan. Users may close their account at any time.') }
    ];
  }

  function privacySections() {
    return [
      { h: tx('1. Responsable du traitement', '1. Data controller'),
        p: tx("IMMO-WORLD, dont le siège est situé à Cocody Riviera (Abidjan, Côte d'Ivoire), est responsable des données à caractère personnel collectées via la plateforme.",
             'IMMO-WORLD, headquartered in Cocody Riviera (Abidjan, Côte d\'Ivoire), is the controller of personal data collected through the platform.') },
      { h: tx('2. Données collectées', '2. Data collected'),
        p: tx("Identité, coordonnées, informations sur les biens, données de paiement (traitées par nos partenaires agréés) et journaux de connexion nécessaires à la sécurité du service.",
             'Identity, contact details, property information, payment data (processed by our approved partners) and connection logs required for service security.') },
      { h: tx('3. Finalités', '3. Purposes'),
        p: tx("Gestion des comptes, mise en relation bailleurs/locataires, suivi des loyers, prévention de la fraude et assistance client. Aucune donnée n'est vendue à des tiers.",
             'Account management, landlord/tenant matching, rent tracking, fraud prevention and customer support. No data is sold to third parties.') },
      { h: tx('4. Conformité ARTCI', '4. ARTCI compliance'),
        p: tx("Conformément à la loi ivoirienne n° 2013-450 relative à la protection des données à caractère personnel, IMMO-WORLD est déclarée auprès de l'ARTCI (Autorité de Régulation des Télécommunications/TIC de Côte d'Ivoire).",
             'In accordance with Ivorian law No. 2013-450 on the protection of personal data, IMMO-WORLD is registered with ARTCI (the Telecommunications/ICT Regulatory Authority of Côte d\'Ivoire).') },
      { h: tx('5. Conservation & sécurité', '5. Retention & security'),
        p: tx("Les données sont chiffrées et conservées le temps nécessaire aux finalités décrites, puis supprimées. Elles peuvent être effacées sur simple demande.",
             'Data is encrypted and kept only as long as needed for the purposes described, then deleted. It can be erased on request.') },
      { h: tx('6. Vos droits', '6. Your rights'),
        p: tx("Vous disposez d'un droit d'accès, de rectification, d'opposition et de suppression. Pour l'exercer, écrivez à privacy@immo-world.ci.",
             'You have rights of access, rectification, objection and deletion. To exercise them, write to privacy@immo-world.ci.') }
    ];
  }

  function legalModal(kind) {
    var sections = kind === 'privacy' ? privacySections() : termsSections();
    var body = sections.map(function (section) {
      return '<section class="legal-block"><h4>' + escapeHtml(section.h) + '</h4><p>' + escapeHtml(section.p) + '</p></section>';
    }).join('');

    openModal(
      kind === 'privacy' ? t('footer.privacyTitle') : t('footer.termsTitle'),
      kind === 'privacy' ? t('footer.privacySub') : t('footer.termsSub'),
      '<div class="legal-updated"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i> ' + escapeHtml(t('footer.legalUpdated')) + '</div>' +
      '<div class="legal-body">' + body + '</div>' +
      '<div class="modal-actions">' +
        '<button type="button" class="btn btn-orange btn-block" data-close-modal>' + escapeHtml(t('footer.close')) + '</button>' +
      '</div>'
    );
  }

  /* Actions déléguées : gestion, maintenance et pied de page. */
  document.addEventListener('click', function (event) {
    var tab = event.target.closest('[data-manage-tab-btn]');
    if (tab) { manageTab(tab.getAttribute('data-manage-tab-btn')); return; }

    var receiptBtn = event.target.closest('[data-receipt]');
    if (receiptBtn) {
      event.preventDefault();
      openReceiptModal(
        receiptBtn.getAttribute('data-receipt'),
        parseInt(receiptBtn.getAttribute('data-receipt-month'), 10)
      );
      return;
    }

    if (event.target.closest('[data-receipt-print]')) { printReceipt(); return; }
    if (event.target.closest('[data-receipt-copy]')) { copyReceiptSummary(); return; }

    if (event.target.closest('[data-toggle-expense-form]')) { toggleExpenseForm(null); return; }

    var expenseDelete = event.target.closest('[data-expense-delete]');
    if (expenseDelete) {
      var expenseId = expenseDelete.getAttribute('data-expense-delete');
      writeJson(EXPENSES_KEY, loadExpenses().filter(function (item) { return item.id !== expenseId; }));
      renderExpenses();
      toast(t('exp.deleted'));
      return;
    }

    var cell = event.target.closest('[data-ledger-cell]');
    if (cell) { cycleLedgerCell(cell); return; }

    var ticketBtn = event.target.closest('[data-ticket-cycle]');
    if (ticketBtn) { cycleTicket(ticketBtn.getAttribute('data-ticket-cycle')); return; }

    if (event.target.closest('[data-new-ticket]')) { newTicketModal(); return; }

    var footer = event.target.closest('[data-footer]');
    if (footer) {
      event.preventDefault();
      var kind = footer.getAttribute('data-footer');
      if (kind === 'contact') { contactModal(); }
      else if (kind === 'privacy') { legalModal('privacy'); }
      else { legalModal('terms'); }
    }
  });

  ensureManageSeed();

  var expenseForm = $('#expenseForm');
  if (expenseForm) { expenseForm.addEventListener('submit', saveExpense); }

  /* ============================================================
     14. LANGUE
     ============================================================ */
  function applyLanguage(lang) {
    var normalized = String(lang || 'fr').toLowerCase();
    currentLang = I18N[normalized] ? normalized : 'fr';
    root.lang = currentLang;
    root.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    if (langSelect) {
      var matched = null;
      Array.prototype.forEach.call(langSelect.options, function (option) {
        if (!matched && option.value.toLowerCase() === currentLang) { matched = option; }
      });
      langSelect.value = matched ? matched.value : currentLang;
    }

    $$('[data-i18n]').forEach(function (element) {
      element.textContent = t(element.dataset.i18n);
    });

    $$('[data-i18n-html]').forEach(function (element) {
      element.innerHTML = t(element.dataset.i18nHtml);
    });

    $$('[data-i18n-placeholder]').forEach(function (element) {
      element.placeholder = t(element.dataset.i18nPlaceholder);
    });

    $$('[data-i18n-title]').forEach(function (element) {
      element.title = t(element.dataset.i18nTitle);
    });

    $$('[data-i18n-aria-label]').forEach(function (element) {
      element.setAttribute('aria-label', t(element.dataset.i18nAriaLabel));
    });

    populateCommunes();
    renderSavedMessages();
    refreshManageTexts();
    refreshPayment();
    renderTenants();
    renderLedger();
    renderTickets();
    renderExpenses();
    renderKYCAdmin();
    renderTransactions();
    renderTransferSuggestions();
    refreshTransferUi();
    applyLikes();
    updateDistanceBadges();
    if (activeViewMode === 'map') { renderPropertyMap(); }
    if (currentReceipt && $('#receiptDoc')) {
      openReceiptModal(currentReceipt.tenantId, currentReceipt.month);
    }
    if (currentTxnReceiptId && $('#txnReceiptDoc')) {
      openTxnReceipt(currentTxnReceiptId);
    }
    // Hero KPI count-up values are numeric (not translated); keep final text intact.
    if (typeof finishStatCountUp === 'function') { finishStatCountUp(); }
  }

  function changeLanguage(lang) {
    var next = String(lang || '').toLowerCase();
    if (!I18N[next]) { next = 'fr'; }

    applyLanguage(next);
    store.set('immo-lang', next);

    if (langSelect) {
      var option = langSelect.options[langSelect.selectedIndex];
      if (option) { toast(t('toast.lang', { lang: option.textContent.trim() })); }
    }
  }

  // La fonction doit être globale pour le onchange="changeLanguage(this.value)" du select.
  window.changeLanguage = changeLanguage;

  // KYC init and data functions
  function initKYC() {
    const STORAGE_KEY = 'immo_kyc_submissions';
    const defaultSubmissions = [
      // Default demo data if no submissions exist
      {
        id: 'kyc-001',
        userId: 'user-1',
        fullName: 'Marie Dubois',
        phone: '+33 6 12 34 56 78',
        role: 'tenant',
        commune: 'Paris',
        quartier: 'Ménilmontant',
        lot: '12',
        ilot: 'A',
        documentType: 'profile',
        documentUrl: 'assets/img/profile-photo-1.jpg',
        idDocumentUrl: 'assets/img/identity-card-1.jpg',
        status: 'verified',
        submittedAt: '2024-03-15T10:30:00Z',
        verifiedAt: '2024-03-20T14:45:00Z',
        verifiedBy: 'admin-01',
        rejectionReason: null
      },
      {
        id: 'kyc-002',
        userId: 'user-2',
        fullName: 'Jean Martin',
        phone: '+33 6 23 45 67 89',
        role: 'owner',
        commune: 'Lyon',
        quartier: 'Presquîle',
        lot: '5',
        ilot: 'B',
        documentType: 'profile',
        documentUrl: 'assets/img/profile-photo-2.jpg',
        idDocumentUrl: 'assets/img/identity-card-2.jpg',
        status: 'pending',
        submittedAt: '2024-03-18T09:15:00Z',
        verifiedAt: null,
        verifiedBy: null,
        rejectionReason: null
      },
      {
        id: 'kyc-003',
        userId: 'user-3',
        fullName: 'Sophie Leroy',
        phone: '+33 6 34 56 78 90',
        role: 'tenant',
        commune: 'Marseille',
        quartier: 'Quartier Nord',
        lot: '8',
        ilot: 'C',
        documentType: 'profile',
        documentUrl: 'assets/img/profile-photo-3.jpg',
        idDocumentUrl: 'assets/img/identity-card-3.jpg',
        status: 'rejected',
        submittedAt: '2024-03-20T11:00:00Z',
        verifiedAt: null,
        verifiedBy: null,
        rejectionReason: 'Document flou - photo non identifiable'
      }
    ];

    const existing = localStorage.getItem(STORAGE_KEY);
    if (!existing) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultSubmissions));
    }

    // Show KYC Status Card if there's a pending submission from registration
    showKYCStatusCardOnLoad();
  }

  /* ---------- KYC Admin (Demo / frontend only) ---------- */
  // TODO [BACKEND RBAC]: Restrict KYC Admin tab and approve/reject actions to session.role === 'admin'
  // TODO API PHP/MySQL: replace localStorage with GET/PATCH /api/kyc/submissions + secure file storage.
  var kycAdminFilter = 'all';

  function kycSeedDefaults() {
    return [
      {
        id: 'kyc-seed-001',
        userId: 'user-seed-001',
        fullName: 'Aïcha Koné',
        phone: '+225 07 08 09 10 11',
        idDocument: 'CI-1024-55889',
        idType: 'cni',
        commune: 'Cocody',
        quartier: 'Riviera Golf',
        role: 'locataire',
        documentType: 'selfie',
        documentUrl: 'assets/img/doc-front.svg',
        selfieUrl: 'assets/img/avatar-default.svg',
        status: 'pending',
        submittedAt: '2026-11-08T09:15:00Z',
        verifiedAt: null,
        verifiedBy: null,
        rejectionReason: null
      },
      {
        id: 'kyc-seed-002',
        userId: 'user-seed-002',
        fullName: 'Kouamé Yao',
        phone: '+225 05 44 33 22 11',
        idDocument: 'CI-2040-11223',
        idType: 'cni',
        commune: 'Marcory',
        quartier: 'Zone 4',
        role: 'bailleur',
        documentType: 'document',
        documentUrl: 'assets/img/doc-back.svg',
        selfieUrl: 'assets/img/avatar-default.svg',
        status: 'verified',
        submittedAt: '2026-10-28T14:30:00Z',
        verifiedAt: '2026-10-29T10:05:00Z',
        verifiedBy: 'admin-demo',
        rejectionReason: null
      },
      {
        id: 'kyc-seed-003',
        userId: 'user-seed-003',
        fullName: 'Mariam Diallo',
        phone: '+225 01 22 33 44 55',
        idDocument: 'PP-AJ-778899',
        idType: 'passport',
        commune: 'Yopougon',
        quartier: 'Ananeraie',
        role: 'agence',
        documentType: 'document',
        documentUrl: 'assets/img/doc-front.svg',
        selfieUrl: 'assets/img/avatar-default.svg',
        status: 'rejected',
        submittedAt: '2026-11-02T11:00:00Z',
        verifiedAt: '2026-11-03T08:20:00Z',
        verifiedBy: 'admin-demo',
        rejectionReason: 'Blurry document'
      }
    ];
  }

  function ensureKYCSeedData() {
    var list = getSubmissions();
    if (!Array.isArray(list)) { list = []; }
    if (list.length === 0) {
      list = kycSeedDefaults();
      saveKYCSubmissions(list);
      return list;
    }
    var changed = false;
    var seeds = kycSeedDefaults();
    seeds.forEach(function (seed) {
      if (!list.some(function (item) { return item && item.id === seed.id; })) {
        // Add missing defaults without removing real user submissions.
        list.push(seed);
        changed = true;
      }
    });
    if (changed) { saveKYCSubmissions(list); }
    return list;
  }

  function saveKYCSubmissions(list) {
    try { window.localStorage.setItem('immo_kyc_submissions', JSON.stringify(Array.isArray(list) ? list : [])); } catch (e) {}
  }

  function normalizeKYCStatus(status) {
    if (status === 'verified' || status === 'rejected' || status === 'pending') { return status; }
    return 'pending';
  }

  function kycStatusLabel(status) {
    var key = 'kycAdmin.status.' + normalizeKYCStatus(status);
    return t(key);
  }

  function kycRoleLabel(role) {
    if (role === 'bailleur' || role === 'agence' || role === 'locataire') { return t('kycAdmin.role.' + role); }
    return role || '—';
  }

  function kycDisplayPhone(value) {
    var phone = String(value || '').trim();
    if (!phone) { return '—'; }
    if (phone.indexOf('+225') !== 0) { phone = '+225 ' + phone; }
    return phone;
  }

  function kycDateLabel(iso) {
    if (!iso) { return '—'; }
    var d = new Date(iso);
    if (isNaN(d.getTime())) { return String(iso); }
    try {
      return d.toLocaleString(currentLang === 'fr' ? 'fr-FR' : 'en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch (e) { return d.toISOString().slice(0, 16).replace('T', ' '); }
  }

  function kycInitials(name) {
    var parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) { return '?'; }
    return (parts[0][0] + (parts[1] ? parts[1][0] : '')).toUpperCase();
  }

  function getKYCSubmissionsSorted() {
    var list = ensureKYCSeedData();
    return list.slice().sort(function (a, b) {
      return new Date(b.submittedAt || 0).getTime() - new Date(a.submittedAt || 0).getTime();
    });
  }

  function renderKYCAdmin() {
    var list = getKYCSubmissionsSorted();
    var counts = { all: list.length, pending: 0, verified: 0, rejected: 0 };
    list.forEach(function (item) { counts[normalizeKYCStatus(item.status)] += 1; });

    var summary = document.getElementById('kycAdminSummary');
    if (summary) { summary.textContent = t('kycAdmin.summary', { total: String(counts.all), pending: String(counts.pending) }); }

    var kpis = document.getElementById('kycAdminKpis');
    if (kpis) {
      kpis.innerHTML =
        '<div class="kyc-admin-kpi"><span>' + escapeHtml(t('kycAdmin.kpi.total')) + '</span><strong>' + counts.all + '</strong></div>' +
        '<div class="kyc-admin-kpi is-pending"><span>' + escapeHtml(t('kycAdmin.kpi.pending')) + '</span><strong>' + counts.pending + '</strong></div>' +
        '<div class="kyc-admin-kpi is-verified"><span>' + escapeHtml(t('kycAdmin.kpi.verified')) + '</span><strong>' + counts.verified + '</strong></div>' +
        '<div class="kyc-admin-kpi is-rejected"><span>' + escapeHtml(t('kycAdmin.kpi.rejected')) + '</span><strong>' + counts.rejected + '</strong></div>';
    }

    var cAll = document.getElementById('kycCountAll'); if (cAll) cAll.textContent = String(counts.all);
    var cPending = document.getElementById('kycCountPending'); if (cPending) cPending.textContent = String(counts.pending);
    var cVerified = document.getElementById('kycCountVerified'); if (cVerified) cVerified.textContent = String(counts.verified);
    var cRejected = document.getElementById('kycCountRejected'); if (cRejected) cRejected.textContent = String(counts.rejected);

    $$('.txn-filter[data-kyc-filter]').forEach(function (btn) {
      var active = btn.getAttribute('data-kyc-filter') === kycAdminFilter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    var filtered = list.filter(function (item) {
      if (kycAdminFilter === 'all') { return true; }
      return normalizeKYCStatus(item.status) === kycAdminFilter;
    });

    var listEl = document.getElementById('kycAdminList');
    var emptyEl = document.getElementById('kycAdminEmpty');
    if (!listEl) { return; }
    if (!filtered.length) {
      listEl.innerHTML = '';
      if (emptyEl) { emptyEl.hidden = false; }
      return;
    }
    if (emptyEl) { emptyEl.hidden = true; }

    listEl.innerHTML = filtered.map(function (item) {
      var status = normalizeKYCStatus(item.status);
      var loc = [item.commune, item.quartier].filter(Boolean).join(' · ');
      return '<article class="kyc-admin-item">' +
        '<div class="kyc-admin-avatar" aria-hidden="true">' + escapeHtml(kycInitials(item.fullName)) + '</div>' +
        '<div class="kyc-admin-main">' +
          '<div class="kyc-admin-top">' +
            '<strong class="kyc-admin-name">' + escapeHtml(item.fullName || '—') + '</strong>' +
            '<span class="kyc-admin-status is-' + status + '">' + escapeHtml(kycStatusLabel(status)) + '</span>' +
          '</div>' +
          '<div class="kyc-admin-meta">' +
            escapeHtml(kycRoleLabel(item.role)) + ' · ' + escapeHtml(kycDisplayPhone(item.phone)) + (loc ? ' · ' + escapeHtml(loc) : '') +
            '<br>' + escapeHtml(t('kycAdmin.field.submitted')) + ': ' + escapeHtml(kycDateLabel(item.submittedAt)) +
          '</div>' +
          '<div class="kyc-admin-actions">' +
            '<button type="button" class="kyc-admin-review-btn" data-kyc-review="' + escapeAttr(item.id) + '">' +
              '<i class="fa-solid fa-folder-open" aria-hidden="true"></i> ' + escapeHtml(t('kycAdmin.review')) +
            '</button>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  function openKYCReview(id) {
    var list = getKYCSubmissionsSorted();
    var item = list.find(function (x) { return x && x.id === id; });
    if (!item) { return; }
    var status = normalizeKYCStatus(item.status);
    var loc = [item.commune, item.quartier].filter(Boolean).join(' / ') || '—';
    var docUrl = item.idDocumentPreview || item.documentUrl || item.idDocumentUrl || '';
    var selfieUrl = item.selfiePreview || item.selfieUrl || item.photoUrl || '';
    // If a valid preview exists, render ONLY the image. Otherwise render ONLY the placeholder.
    var docPlaceholder = '<div class="kyc-doc-placeholder"><i class="fa-solid fa-id-card" aria-hidden="true"></i>' + escapeHtml(t('kycAdmin.doc.noPreview')) + '</div>';
    var selfiePlaceholder = '<div class="kyc-doc-placeholder"><i class="fa-solid fa-user" aria-hidden="true"></i>' + escapeHtml(t('kycAdmin.doc.noPreview')) + '</div>';
    var docPreview = docUrl
      ? '<img src="' + escapeAttr(docUrl) + '" alt="' + escapeAttr(t('kycAdmin.doc.document')) + '" class="kyc-review-img" loading="lazy">'
      : docPlaceholder;
    var selfiePreview = selfieUrl
      ? '<img src="' + escapeAttr(selfieUrl) + '" alt="' + escapeAttr(t('kycAdmin.doc.selfie')) + '" class="kyc-review-img" loading="lazy">'
      : selfiePlaceholder;

    var reasonOptions = ['blurry', 'expired', 'mismatch', 'missing', 'other'].map(function (key) {
      return '<option value="' + key + '">' + escapeHtml(t('kycAdmin.reason.' + key)) + '</option>';
    }).join('');

    var body = '<div class="kyc-review-grid">' +
      '<div class="kyc-review-card">' +
        '<h4>' + escapeHtml(t('kycAdmin.modal.title')) + '</h4>' +
        '<div class="kyc-review-row"><span>' + escapeHtml(t('kycAdmin.field.name')) + '</span><strong>' + escapeHtml(item.fullName || '—') + '</strong></div>' +
        '<div class="kyc-review-row"><span>' + escapeHtml(t('kycAdmin.field.role')) + '</span><strong>' + escapeHtml(kycRoleLabel(item.role)) + '</strong></div>' +
        '<div class="kyc-review-row"><span>' + escapeHtml(t('kycAdmin.field.phone')) + '</span><strong>' + escapeHtml(kycDisplayPhone(item.phone)) + '</strong></div>' +
        '<div class="kyc-review-row"><span>' + escapeHtml(t('kycAdmin.field.idType')) + '</span><strong>' + escapeHtml(t('kycAdmin.idType.' + (item.idType || 'cni'))) + '</strong></div>' +
        '<div class="kyc-review-row"><span>' + escapeHtml(t('kycAdmin.field.idNumber')) + '</span><strong>' + escapeHtml(item.idDocument || item.idNumber || '—') + '</strong></div>' +
        '<div class="kyc-review-row"><span>' + escapeHtml(t('kycAdmin.field.commune')) + '</span><strong>' + escapeHtml(loc) + '</strong></div>' +
      '</div>' +
      '<div class="kyc-review-card">' +
        '<h4>' + escapeHtml(t('kycAdmin.field.submitted')) + '</h4>' +
        '<div class="kyc-review-row"><span>' + escapeHtml(t('kycAdmin.field.submitted')) + '</span><strong>' + escapeHtml(kycDateLabel(item.submittedAt)) + '</strong></div>' +
        '<div class="kyc-review-row"><span>Status</span><strong>' + escapeHtml(kycStatusLabel(status)) + '</strong></div>' +
        (item.verifiedAt ? '<div class="kyc-review-row"><span>' + escapeHtml(t('kycAdmin.reviewedAt')) + '</span><strong>' + escapeHtml(kycDateLabel(item.verifiedAt)) + '</strong></div>' : '') +
        (item.rejectionReason ? '<div class="kyc-review-row"><span>' + escapeHtml(t('kycAdmin.rejectionReason')) + '</span><strong>' + escapeHtml(item.rejectionReason) + '</strong></div>' : '') +
        '<p class="kyc-review-status-note">' + escapeHtml(t('kycAdmin.banner')) + '</p>' +
      '</div>' +
    '</div>' +
    '<div class="kyc-review-docs">' +
      '<div class="kyc-doc-box"><div class="kyc-doc-box-head">' + escapeHtml(t('kycAdmin.doc.document')) + '</div><div class="kyc-doc-preview">' + docPreview + '</div></div>' +
      '<div class="kyc-doc-box"><div class="kyc-doc-box-head">' + escapeHtml(t('kycAdmin.doc.selfie')) + '</div><div class="kyc-doc-preview">' + selfiePreview + '</div></div>' +
    '</div>' +
    '<div class="kyc-review-reason">' +
      '<label class="field"><span>' + escapeHtml(t('kycAdmin.rejectReason')) + '</span>' +
        '<select id="kycRejectReasonSelect">' +
          '<option value="">' + escapeHtml(t('kycAdmin.rejectReasonPh')) + '</option>' +
          reasonOptions +
        '</select>' +
      '</label>' +
      '<label class="field" id="kycRejectCustomWrap" hidden><span>&nbsp;</span>' +
        '<textarea id="kycRejectCustom" placeholder="' + escapeAttr(t('kycAdmin.reason.customPh')) + '"></textarea>' +
      '</label>' +
      '<em class="field-error" data-error-for="kycRejectReason" hidden></em>' +
    '</div>' +
    '<div class="kyc-review-actions">' +
      '<button type="button" class="btn btn-green" data-kyc-approve="' + escapeAttr(item.id) + '"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> ' + escapeHtml(t('kycAdmin.approve')) + '</button>' +
      '<button type="button" class="btn btn-danger" data-kyc-reject="' + escapeAttr(item.id) + '"><i class="fa-solid fa-circle-xmark" aria-hidden="true"></i> ' + escapeHtml(t('kycAdmin.reject')) + '</button>' +
    '</div>';

    openModal(t('kycAdmin.modal.title'), t('kycAdmin.modal.sub'), body, { wide: true });
  }

  function setKYCSubmissionStatus(id, status, reason) {
    var list = ensureKYCSeedData();
    var idx = list.findIndex(function (x) { return x && x.id === id; });
    if (idx === -1) { return null; }
    list[idx].status = status;
    list[idx].verifiedAt = new Date().toISOString();
    list[idx].verifiedBy = 'admin-demo';
    list[idx].rejectionReason = status === 'rejected' ? (reason || '') : null;
    saveKYCSubmissions(list);
    return list[idx];
  }

  function bindKYCAdmin() {
    // Filter pills
    document.addEventListener('click', function (event) {
      var filterBtn = event.target.closest('[data-kyc-filter]');
      if (filterBtn) {
        kycAdminFilter = filterBtn.getAttribute('data-kyc-filter') || 'all';
        renderKYCAdmin();
        return;
      }

      var reviewBtn = event.target.closest('[data-kyc-review]');
      if (reviewBtn) {
        event.preventDefault();
        openKYCReview(reviewBtn.getAttribute('data-kyc-review'));
        return;
      }

      var approveBtn = event.target.closest('[data-kyc-approve]');
      if (approveBtn) {
        event.preventDefault();
        var id = approveBtn.getAttribute('data-kyc-approve');
        var updated = setKYCSubmissionStatus(id, 'verified', null);
        closeModal();
        renderKYCAdmin();
        if (updated) { toast(t('kycAdmin.toast.approved', { name: updated.fullName || '' })); }
        return;
      }

      var rejectBtn = event.target.closest('[data-kyc-reject]');
      if (rejectBtn) {
        event.preventDefault();
        var rejectId = rejectBtn.getAttribute('data-kyc-reject');
        var sel = document.getElementById('kycRejectReasonSelect');
        var custom = document.getElementById('kycRejectCustom');
        var reasonValue = sel ? sel.value : '';
        var reason = '';
        if (reasonValue === 'other') {
          reason = custom ? String(custom.value).trim() : '';
        } else if (reasonValue) {
          reason = t('kycAdmin.reason.' + reasonValue);
        }
        if (!reason) {
          var err = document.querySelector('[data-error-for="kycRejectReason"]');
          if (err) { err.textContent = t('kycAdmin.toast.needReason'); err.hidden = false; }
          if (sel && !sel.value) { sel.focus(); } else if (custom) { custom.focus(); }
          return;
        }
        var updatedRejected = setKYCSubmissionStatus(rejectId, 'rejected', reason);
        closeModal();
        renderKYCAdmin();
        if (updatedRejected) { toast(t('kycAdmin.toast.rejected', { name: updatedRejected.fullName || '' })); }
      }
    });

    // Show/hide custom reason field in modal.
    document.addEventListener('change', function (event) {
      var sel = event.target.closest('#kycRejectReasonSelect');
      if (!sel) { return; }
      var wrap = document.getElementById('kycRejectCustomWrap');
      if (wrap) { wrap.hidden = sel.value !== 'other'; }
      var err = document.querySelector('[data-error-for="kycRejectReason"]');
      if (err) { err.hidden = true; err.textContent = ''; }
    });
  }

  function showKYCStatusCardOnLoad() {
    try {
      var card = document.getElementById('kycStatusCard');
      if (!card) { return; }
      var submissions = getSubmissions();
      var pendingSubmission = Array.isArray(submissions) ? submissions.find(function (s) { return s && s.status === 'pending'; }) : null;
      if (pendingSubmission) {
        renderKYCStatusCard(pendingSubmission);
        card.hidden = false;
        if (registerForm) { registerForm.hidden = true; }
      } else {
        card.hidden = true;
      }
    } catch (e) {
      // Optional KYC status card: never block the rest of the app.
    }
  }

  function renderKYCStatusCard(submission) {
    var card = document.getElementById('kycStatusCard');
    if (!card || !submission) { return; }

    var nameEl = document.getElementById('kycApplicantName');
    var roleEl = document.getElementById('kycApplicantRole');
    var phoneEl = document.getElementById('kycApplicantPhone');
    var idEl = document.getElementById('kycApplicantId');
    var badgeText = document.getElementById('kycBadgeText');
    var badge = document.getElementById('kycBadge');

    var roleKey = regRoleLabels[submission.role] || 'reg.roleLocataire';
    var phone = String(submission.phone || '').trim();
    if (phone && phone.indexOf('+225') !== 0) { phone = '+225 ' + phone; }

    if (nameEl) { nameEl.textContent = submission.fullName || '—'; }
    if (roleEl) { roleEl.textContent = t(roleKey); }
    if (phoneEl) { phoneEl.textContent = phone || '—'; }
    if (idEl) { idEl.textContent = submission.idDocument || '—'; }
    if (badgeText) { badgeText.textContent = t('kyc.pendingReview'); }
    if (badge) { badge.className = 'kyc-badge is-pending'; }

    // Timeline: step 1 done, step 2 current, step 3 pending.
    card.querySelectorAll('.kyc-timeline-step').forEach(function (step) {
      var n = step.getAttribute('data-step');
      step.classList.toggle('is-done', n === '1');
      step.classList.toggle('is-current', n === '2');
    });
  }

  function showKYCStatusCard(submission) {
    renderKYCStatusCard(submission);
    var card = document.getElementById('kycStatusCard');
    if (card) { card.hidden = false; }
    if (registerForm) { registerForm.hidden = true; }
  }

  function resetKYCRegistrationView() {
    var card = document.getElementById('kycStatusCard');
    if (card) { card.hidden = true; }
    if (registerForm) {
      registerForm.reset();
      registerForm.hidden = false;
    }
    // Clear validation/upload UI state.
    $$('[data-error-for]').forEach(function (el) { el.hidden = true; el.textContent = ''; });
    $$('.has-error, .is-valid', registerForm || document).forEach(function (el) { el.classList.remove('has-error', 'is-valid'); });
    $$('.upload-field.has-file').forEach(function (el) {
      el.classList.remove('has-file');
      var name = el.querySelector('[data-upload-name]');
      if (name) { name.textContent = ''; }
      var preview = el.querySelector('[data-upload-preview]');
      if (preview) { preview.hidden = true; preview.innerHTML = ''; }
    });
    clearFieldState();
    setRegRole('bailleur');

    var inscriptionPanel = document.querySelector('.view-panel[data-view="inscription"]');
    if (inscriptionPanel) { inscriptionPanel.scrollTop = 0; }
    if (viewSheet) { viewSheet.scrollTop = 0; }
  }

  var kycRegisterAnotherBtn = document.getElementById('kycRegisterAnother');
  if (kycRegisterAnotherBtn) {
    kycRegisterAnotherBtn.addEventListener('click', function (event) {
      event.preventDefault();
      resetKYCRegistrationView();
    });
  }


  function getSubmissions() {
    const data = localStorage.getItem('immo_kyc_submissions');
    return data ? JSON.parse(data) : [];
  }

  /**
   * Render KYC status badge + timeline for a user
   * @param {string} userStatus - 'not-submitted' | 'pending' | 'verified' | 'rejected'
   * @param {object} userData - Optional user data for custom rendering
   */
  function renderKYCStatus(userStatus, userData = null) {
    const card = $('#kycStatusCard');
    const badges = $('.kyc-badges');
    const timelineSteps = $('.kyc-timeline-step');

    if (!card.length) return;

    // Hide card if no status or not-submitted
    if (!userStatus || userStatus === 'not-submitted') {
      card.hide();
      return;
    }

    card.show();

    // Status badge configuration
    const statusConfigs = {
      verified: {
        labelKey: 'kyc.statusVerified',
        badgeClass: 'bg-success',
        timelineClass: 'completed'
      },
      pending: {
        labelKey: 'kyc.statusPending',
        badgeClass: 'bg-warning',
        timelineClass: 'in-progress'
      },
      rejected: {
        labelKey: 'kyc.statusRejected',
        badgeClass: 'bg-danger',
        timelineClass: 'failed'
      }
    };

    const config = statusConfigs[userStatus] || statusConfigs.pending;

    // Render status badge
    badges.empty();
    const badgeHtml = `<span class="kyc-badge ${config.badgeClass}"><i class="fa-solid ${config.badgeClass === 'bg-success' ? 'fa-check' : config.badgeClass === 'bg-warning' ? 'fa-clock' : 'fa-times'}"></i> ${t(config.labelKey)}</span>`;
    badges.html(badgeHtml);

    // Update timeline steps
    timelineSteps.each(function () {
      const step = $(this).data('step');
      if (config.timelineClass) {
        $(this).addClass(config.timelineClass).removeClass('pending failed');
        $(this).find('.kyc-step-number').css('color', '#fff');
      } else {
        $(this).removeClass('completed in-progress failed');
        $(this).find('.kyc-step-number').css('color', '#666');
      }
    });

    // Set timeline progress based on status
    if (userStatus === 'verified') {
      $('.kyc-timeline-step[data-step="1"]').find('.kyc-step-number').css('color', '#28a745').parent().addClass('completed');
      $('.kyc-timeline-step[data-step="2"]').find('.kyc-step-number').css('color', '#28a745').parent().addClass('completed');
      $('.kyc-timeline-step[data-step="3"]').find('.kyc-step-number').css('color', '#28a745').parent().addClass('completed');
    } else if (userStatus === 'pending') {
      $('.kyc-timeline-step[data-step="1"]').find('.kyc-step-number').css('color', '#28a745').parent().addClass('completed');
      $('.kyc-timeline-step[data-step="2"]').find('.kyc-step-number').css('color', '#ffc107').parent().addClass('in-progress');
      $('.kyc-timeline-step[data-step="3"]').removeClass('completed in-progress failed');
    } else if (userStatus === 'rejected') {
      $('.kyc-timeline-step[data-step="1"]').find('.kyc-step-number').css('color', '#dc3545').parent().addClass('failed');
      $('.kyc-timeline-step[data-step="2"]').find('.kyc-step-number').css('color', '#dc3545').parent().addClass('failed');
      $('.kyc-timeline-step[data-step="3"]').find('.kyc-step-number').css('color', '#dc3545').parent().addClass('failed');
    }
  }

  /**
 * Show the KYC Status Card inside the Sign up panel after registration
 * @param {object} submission - The KYC submission object
 */
/**
 * Resolve the language to display on first load:
 * 1) Manually selected language saved in localStorage ('immo-lang')
 * 2) Browser preferred language 2-letter base code (e.g. fr-CI -> fr, en-US -> en)
 * 3) Default 'fr'
 * Auto-detection is intentionally NOT saved to localStorage so changing the
 * browser language still applies on future first-time visits; only a manual
 * click on the language switcher (changeLanguage) persists the preference.
 */
function detectInitialLanguage() {
  var stored = (store.get('immo-lang') || '').toLowerCase();
  if (I18N[stored]) { return stored; }

  var browserLang = '';
  try {
    browserLang = (navigator.languages && navigator.languages[0]) || navigator.language || '';
  } catch (error) { browserLang = ''; }
  var base = String(browserLang || '').toLowerCase().slice(0, 2);
  if (I18N[base]) { return base; }

  return 'fr';
}

var savedLanguage = detectInitialLanguage();

// KYC: handle upload
function handleKYCUpload(type, file) {
  if (!file || !file.type.startsWith('image/')) { toast(t('kyc.invalidFile')); return; }
  if (file.size > 5 * 1024 * 1024) { toast(t('kyc.fileTooLarge')); return; }
  const reader = new FileReader();
  reader.onload = function (e) {
    const dataUrl = e.target.result;
    if (type === 'profile') { $('#profilePhotoPreview').attr('src', dataUrl); }
    else if (type === 'id') { $('#idDocumentPreview').attr('src', dataUrl); }
    const submissions = getSubmissions();
    const now = new Date().toISOString();
    let submission = submissions.find(s => s.userId === getCurrentUserId());
    if (!submission) {
      submission = { id: 'kyc-' + Date.now(), userId: getCurrentUserId(), fullName: getCurrentUserName() || t('kyc.defaultApplicant'), phone: '', role: '', commune: '', quartier: '', lot: '', ilot: '', documentType: type, documentUrl: type === 'profile' ? dataUrl : submission?.documentUrl, idDocumentUrl: type === 'id' ? dataUrl : submission?.idDocumentUrl, status: 'pending', submittedAt: now, verifiedAt: null, verifiedBy: null, rejectionReason: null };
      submissions.push(submission);
    } else if (type === 'profile') { submission.documentUrl = dataUrl; }
    else if (type === 'id') { submission.idDocumentUrl = dataUrl; }
    if (!submission.submittedAt) { submission.submittedAt = now; }
    localStorage.setItem('immo_kyc_submissions', JSON.stringify(submissions));
    renderKYCStatus(submission.status);
    renderKYCAdminPanel();
    showKYCStatusCard(submission);
    toast(t('kyc.uploadSuccess'));
  };
  reader.readAsDataURL(file);
}

// KYC: get current user
function getCurrentUserId() {
  const user = localStorage.getItem('immo-user');
  if (user) { const u = JSON.parse(user); return u.id || u.username || 'user-1'; }
  return 'user-1';
}
function getCurrentUserName() {
  const user = localStorage.getItem('immo-user');
  if (user) { const u = JSON.parse(user); return u.fullName || u.name || u.username || null; }
  return null;
}

/**
 * Open admin review modal for a submission
 */
function openAdminReview(submission) {
  $('#adminReviewId').text(submission.id);
  $('#adminReviewName').text(submission.fullName);
  $('#adminReviewPhone').text(submission.phone);
  $('#adminReviewCommunes').text(`${submission.commune} - ${submission.quartier}`);
  const img1 = $('#adminReviewPhotoPreview')[0];
  const img2 = $('#adminReviewIdPreview')[0];
  if (submission.documentUrl) { img1.src = submission.documentUrl; img1.style.display = 'block'; }
  else { img1.style.display = 'none'; }
  if (submission.idDocumentUrl) { img2.src = submission.idDocumentUrl; img2.style.display = 'block'; }
  else { img2.style.display = 'none'; }
  window.currentReviewSubmission = submission;
  $('#adminReviewModal').removeClass('hidden').addClass('flex');
}

/**
 * Approve a KYC submission
 */
function approveSubmission(id) {
  const submissions = getSubmissions();
  const submission = submissions.find(s => s.id === id);
  if (!submission) { toast(t('kyc.submissionNotFound')); return; }
  submission.status = 'verified';
  submission.verifiedAt = new Date().toISOString();
  submission.verifiedBy = 'admin-01';
  localStorage.setItem('immo_kyc_submissions', JSON.stringify(submissions));
  renderKYCStatus('verified');
  renderKYCAdminPanel();
  toast(t('kyc.approved', { name: submission.fullName }));
  $('#adminReviewModal').addClass('hidden').removeClass('flex');
  window.currentReviewSubmission = null;
}

/**
 * Reject a KYC submission
 */
function rejectSubmission(id) {
  const submissions = getSubmissions();
  const submission = submissions.find(s => s.id === id);
  if (!submission) { toast(t('kyc.submissionNotFound')); return; }
  $('#rejectReason').val('');
  $('#rejectSubmissionId').val(id);
  $('#rejectModal').removeClass('hidden').addClass('flex');
}

/**
 * Confirm rejection of a submission
 */
function confirmRejection() {
  const id = $('#rejectSubmissionId').val();
  const reason = $('#rejectReason').val().trim();
  if (!reason) { toast(t('kyc.rejectionReasonRequired')); return; }
  const submissions = getSubmissions();
  const submission = submissions.find(s => s.id === id);
  if (!submission) { toast(t('kyc.submissionNotFound')); $('#rejectModal').addClass('hidden').removeClass('flex'); return; }
  submission.status = 'rejected';
  submission.rejectionReason = reason;
  submission.verifiedAt = null;
  submission.verifiedBy = null;
  localStorage.setItem('immo_kyc_submissions', JSON.stringify(submissions));
  renderKYCStatus('rejected');
  renderKYCAdminPanel();
  toast(t('kyc.rejected', { name: submission.fullName, reason }));
  $('#rejectModal').addClass('hidden').removeClass('flex');
  window.currentReviewSubmission = null;
}
  if (!I18N[savedLanguage]) { savedLanguage = 'fr'; }
  applyLanguage(savedLanguage);
  bindTransferUi();
  bindKYCAdmin();

  if (searchForm) {
    searchForm.addEventListener('change', function (event) {
      if (event.target === citySelect) { populateCommunes(); }
      applyFilters();
    });
    searchForm.addEventListener('input', applyFilters);

    searchForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var visible = applyFilters();
      var catalog = $('#catalogue');
      if (catalog) { catalog.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      toast(t('toast.search', { count: visible }));
    });

    var resetButton = $('#resetFilters');
    if (resetButton) { resetButton.addEventListener('click', resetFilters); }
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      activeType = chip.dataset.typeFilter;
      chips.forEach(function (other) {
        other.classList.toggle('is-active', other === chip);
      });
      applyFilters();
    });
  });

  // Catalog view toggle (List / Map)
  $$('.view-toggle-btn[data-view-mode]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setCatalogViewMode(btn.getAttribute('data-view-mode'));
    });
  });

  // "Use my location" / distance sorting
  var nearMeBtn = document.getElementById('nearMeBtn');
  if (nearMeBtn) {
    nearMeBtn.addEventListener('click', function () { requestUserLocation(); });
  }

  // Map popup "View details" -> open existing property modal.
  document.addEventListener('click', function (event) {
    var btn = event.target.closest('[data-map-details]');
    if (!btn) { return; }
    event.preventDefault();
    var id = String(btn.getAttribute('data-map-details') || '');
    var card = grid ? grid.querySelector('.property-card[data-id="' + CSS.escape(id) + '"]') : null;
    if (card) { detailsModal(card); }
  });

  populateCommunes();
  applyFilters();

  /* ============================================================
     15. ACTIONS DES ANNONCES
     ============================================================ */
  document.addEventListener('click', function (event) {
    var trigger = event.target.closest('[data-action]');
    if (!trigger) { return; }

    var card = trigger.closest('.property-card');
    if (!card) { return; }

    var action = trigger.dataset.action;

    if (action === 'details') {
      detailsModal(card);
      return;
    }

    if (action === 'like') {
      toggleLike(card, trigger);
      return;
    }

    if (action === 'comment') {
      commentsModal(card);
      return;
    }

    if (action === 'files') {
      filesModal(card);
      return;
    }

    if (action === 'call') {
      event.preventDefault();
      callModal(card);
    }
  });

  /* ============================================================
     16. BOUTONS DE DÉMONSTRATION & FERMETURES
     ============================================================ */
  document.addEventListener('click', function (event) {
    var cta = event.target.closest('[data-cta]');
    if (cta) {
      toast(t('toast.demo', { name: t(cta.dataset.cta) }));
      return;
    }

    var chat = event.target.closest('[data-chat]');
    if (chat) {
      openChat(chat.dataset.chat);
    }
  });

  document.addEventListener('click', function (event) {
    if (event.target.closest('[data-close-view]')) { closeView(); }
    if (event.target.closest('[data-close-modal]')) { closeModal(); }
    if (event.target.closest('[data-reset-filters]')) { resetFilters(); }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') { return; }
    if (modal && !modal.hidden) {
      closeModal();
    } else if (viewSheet && !viewSheet.hidden) {
      closeView();
    }
  });

  // Accessibilité : les déclencheurs d'action (vignette / titre) répondent à Entrée et Espace.
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Enter' && event.key !== ' ' && event.key !== 'Spacebar') { return; }
    var trigger = event.target.closest('[data-action][role="button"]');
    if (!trigger) { return; }
    if (!trigger.closest('.property-card')) { return; }
    event.preventDefault();
    trigger.click();
  });

  /* ============================================================
     17. NAVIGATION BASSE (5 VUES)
     ============================================================ */
  var tabs = $$('.tab');

  function openView(name, role, mode) {
    if (!viewSheet) { return; }

    var panels = $$('.view-panel', viewSheet);
    var found = false;

    panels.forEach(function (panel) {
      var isOpen = panel.dataset.view === name;
      panel.classList.toggle('is-open', isOpen);
      if (isOpen) { found = true; }
    });

    if (!found) { return; }

    closeModal();

    tabs.forEach(function (tab) {
      tab.classList.toggle('is-active', tab.dataset.view === name);
    });

    if (name === 'inscription') {
      // Réinitialise la vue : « Inscription » rouvre la création de compte par
      // défaut, sauf demande explicite (data-auth-mode="login").
      setAuthMode(mode === 'login' ? 'login' : 'register');
      if (role) { setRegRole(role); }
    }

    viewSheet.hidden = false;
    syncScrollLock();

    var activePanel = $('.view-panel.is-open', viewSheet);
    if (activePanel) { activePanel.scrollTop = 0; }
  }

  function closeView() {
    if (!viewSheet || viewSheet.hidden) { return; }
    viewSheet.hidden = true;
    tabs.forEach(function (tab) { tab.classList.remove('is-active'); });
    syncScrollLock();
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      if (viewSheet && !viewSheet.hidden && tab.classList.contains('is-active')) {
        closeView();
        return;
      }
      openView(tab.dataset.view);
    });
  });

  $$('[data-open-view]').forEach(function (button) {
    button.addEventListener('click', function () {
      openView(button.dataset.openView, button.dataset.role, button.dataset.authMode);
    });
  });
  /* ============================================================
     16. PWA: Service Worker + install prompt
     ============================================================ */
  function isPwaStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
  }

  function initPwa() {
    // Register service worker (relative scope works inside /estate/ subfolder).
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('./sw.js').catch(function () {});
      });
    }

    // Only show the install banner when the browser confirms installability
    // and the app is not already running in standalone mode.
    if (isPwaStandalone()) { return; }

    var deferredPrompt = null;
    try {
      if (sessionStorage.getItem('immo-pwa-dismissed') === '1') { return; }
    } catch (e) {}

    var banner = document.createElement('div');
    banner.className = 'pwa-banner';
    banner.id = 'pwaBanner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('data-i18n-aria-label', 'pwa.install');
    banner.setAttribute('aria-label', t('pwa.install'));
    banner.hidden = true;
    banner.innerHTML =
      '<span class="pwa-banner-icon" aria-hidden="true"><i class="fa-solid fa-mobile-screen-button"></i></span>' +
      '<div class="pwa-banner-text">' +
        '<strong data-i18n="pwa.install">' + escapeHtml(t('pwa.install')) + '</strong>' +
        '<span data-i18n="pwa.bannerSub">' + escapeHtml(t('pwa.bannerSub')) + '</span>' +
      '</div>' +
      '<button type="button" class="btn btn-orange btn-mini" id="pwaInstallBtn" data-i18n="pwa.installAction">' + escapeHtml(t('pwa.installAction')) + '</button>' +
      '<button type="button" class="pwa-banner-close" id="pwaDismissBtn" data-i18n-aria-label="pwa.dismiss" aria-label="' + escapeAttr(t('pwa.dismiss')) + '">' +
        '<i class="fa-solid fa-xmark" aria-hidden="true"></i>' +
      '</button>';
    document.body.appendChild(banner);

    function dismissBanner() {
      banner.hidden = true;
      try { sessionStorage.setItem('immo-pwa-dismissed', '1'); } catch (e) {}
    }

    banner.querySelector('#pwaDismissBtn').addEventListener('click', dismissBanner);
    banner.querySelector('#pwaInstallBtn').addEventListener('click', function () {
      if (!deferredPrompt) { return; }
      var prompt = deferredPrompt;
      deferredPrompt = null;
      banner.hidden = true;
      if (typeof prompt.prompt === 'function') {
        prompt.prompt();
        if (prompt.userChoice && typeof prompt.userChoice.then === 'function') {
          prompt.userChoice.then(function (choice) {
            if (choice && choice.outcome === 'accepted') { toast(t('pwa.installed')); }
          });
        }
      }
    });

    window.addEventListener('beforeinstallprompt', function (event) {
      event.preventDefault();
      deferredPrompt = event;
      banner.hidden = false;
    });

    window.addEventListener('appinstalled', function () {
      deferredPrompt = null;
      banner.hidden = true;
    });
  }

  initPwa();
  /* ============================================================
     17. DISTINCT SECTION ENTRANCE / COUNT-UP ANIMATIONS
     CSS handles page-load animations; IntersectionObserver handles
     scroll reveals with distinct motion per section (zero bounce).
     ============================================================ */
  var statCountUpSpecs = [];
  var statCountUpStarted = false;
  var statCountUpDone = false;

  function formatAnimatedStat(spec, value) {
    if (spec.decimals) { return value.toFixed(spec.decimals) + spec.suffix; }
    return Math.round(value).toLocaleString('en-US') + spec.suffix;
  }

  function finalizeStatCountUp() {
    statCountUpSpecs.forEach(function (spec) {
      spec.el.textContent = spec.finalText;
      spec.el.setAttribute('data-count-final', spec.finalText);
    });
    statCountUpDone = true;
  }

  // Called on language change so FR/EN switching never alters final KPI text.
  function finishStatCountUp() {
    if (!statCountUpDone) { return; }
    statCountUpSpecs.forEach(function (spec) {
      if (spec.el.textContent !== spec.finalText) { spec.el.textContent = spec.finalText; }
    });
  }

  function runStatCountUp() {
    if (statCountUpStarted || !statCountUpSpecs.length) { return; }
    statCountUpStarted = true;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finalizeStatCountUp();
      return;
    }
    var duration = 2000; // 2-second smooth easeOutQuart count-up
    var startedAt = null;
    function frame(now) {
      if (startedAt === null) { startedAt = now; }
      var progress = Math.min((now - startedAt) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 4); // easeOutQuart
      statCountUpSpecs.forEach(function (spec) {
        spec.el.textContent = formatAnimatedStat(spec, spec.target * eased);
      });
      if (progress < 1) {
        window.requestAnimationFrame(frame);
      } else {
        finalizeStatCountUp();
      }
    }
    window.requestAnimationFrame(frame);
  }

  function initStatCountUp() {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    $$('.hero-stats .stat-value').forEach(function (el) {
      var finalText = el.textContent.trim();
      var grouped = finalText.match(/^(\d{1,3}(?:,\d{3})+)(.*)$/);
      var decimal = finalText.match(/^(\d+(?:\.\d+)?)(.*)$/);
      var numStr = '';
      var suffix = '';
      var decimals = 0;
      if (grouped) {
        numStr = grouped[1].replace(/,/g, '');
        suffix = grouped[2];
      } else if (decimal) {
        numStr = decimal[1];
        suffix = decimal[2];
        decimals = decimal[1].indexOf('.') >= 0 ? decimal[1].split('.')[1].length : 0;
      } else {
        return;
      }
      var spec = {
        el: el,
        target: parseFloat(numStr),
        suffix: suffix,
        decimals: decimals,
        finalText: finalText
      };
      if (!isFinite(spec.target)) { return; }
      statCountUpSpecs.push(spec);
      if (!reduced) { el.textContent = formatAnimatedStat(spec, 0); }
    });
    if (reduced) { statCountUpStarted = true; finalizeStatCountUp(); return; }

    var statsEl = $('.hero-stats');
    function scheduleCountUp() {
      // Align with the CSS pop-and-settle entrance (0.48s / 0.58s / 0.68s).
      window.setTimeout(runStatCountUp, 480);
    }
    if (statsEl && 'IntersectionObserver' in window) {
      var statsObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.11) {
            scheduleCountUp();
            statsObserver.disconnect();
          }
        });
      }, { threshold: [0.12] });
      statsObserver.observe(statsEl);
    } else {
      scheduleCountUp();
    }
  }

  function initSectionAnimations() {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var observer = null;
    var sideSelector = '.trust-item';
    var headSelector = '.section-head';
    var cardSelector = '.property-card';

    function isInViewport(el) {
      var rect = el.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0 &&
        rect.bottom > 0 && rect.right > 0 &&
        rect.top < window.innerHeight && rect.left < window.innerWidth;
    }

    function markVisible(el) {
      if (!el || el.classList.contains('is-visible')) { return; }
      el.classList.add('is-visible');
      if (observer) { observer.unobserve(el); }
      // Enable snappy card hover once the staggered lift + zoom has finished.
      if (el.classList.contains('anim-card-reveal')) {
        window.setTimeout(function () { el.classList.add('anim-done'); }, 1250);
      }
    }

    function prepare(el, className, threshold) {
      if (!el) { return; }
      if (!el.classList.contains(className)) { el.classList.add(className); }
      if (el.classList.contains('is-visible')) { return; }
      el.setAttribute('data-reveal-threshold', String(threshold));
      el.classList.add('anim-observe');
      if (observer) { observer.observe(el); }
      else if (reduced || isInViewport(el)) { markVisible(el); }
    }

    function collectTargets() {
      $$(sideSelector).forEach(function (el) { prepare(el, 'anim-side-reveal', 0.12); });
      $$(headSelector).forEach(function (el) { prepare(el, 'anim-section-head', 0.12); });
      $$(cardSelector).forEach(function (el) { prepare(el, 'anim-card-reveal', 0.08); });
    }

    function flushVisibleReveals() {
      $$('.anim-observe:not(.is-visible)').forEach(function (el) {
        if (reduced || isInViewport(el)) { markVisible(el); }
      });
    }

    if ('IntersectionObserver' in window && !reduced) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) { return; }
          var required = parseFloat(entry.target.getAttribute('data-reveal-threshold')) || 0.08;
          if (entry.intersectionRatio >= Math.max(required - 0.002, 0.07)) {
            markVisible(entry.target);
          }
        });
      }, { threshold: [0.08, 0.12] });
      collectTargets();
    } else {
      collectTargets();
      flushVisibleReveals();
    }

    // Safety net: hidden tabs/modals, filtered cards and dynamically rendered cards
    // are re-observed and revealed when they enter the viewport.
    var flushScheduled = false;
    function scheduleFlush() {
      if (flushScheduled) { return; }
      flushScheduled = true;
      window.requestAnimationFrame(function () {
        flushScheduled = false;
        collectTargets();
        flushVisibleReveals();
      });
    }
    if ('MutationObserver' in window) {
      var mutationObserver = new MutationObserver(function (mutations) {
        var relevant = false;
        mutations.forEach(function (mutation) {
          if (mutation.type === 'childList') {
            Array.prototype.forEach.call(mutation.addedNodes, function (node) {
              if (node.nodeType === 1) {
                if (node.matches && node.matches(sideSelector + ', ' + headSelector + ', ' + cardSelector)) { relevant = true; }
                else if (node.querySelectorAll && node.querySelectorAll(cardSelector).length) { relevant = true; }
              }
            });
          } else {
            relevant = true;
          }
        });
        if (relevant) { scheduleFlush(); }
      });
      mutationObserver.observe(document.body, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ['hidden', 'class', 'style']
      });
    }
    window.addEventListener('resize', scheduleFlush, { passive: true });
    window.setTimeout(flushVisibleReveals, 2200);
  }

  initStatCountUp();
  initSectionAnimations();
})();
