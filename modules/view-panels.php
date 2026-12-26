<?php
require_once __DIR__ . '/../includes/data.php';
require_once __DIR__ . '/managed-property-card.php';
$regCommunes = $communes ?? [];
$managedProperties = $managedProperties ?? [];
?>
<!--
    Feuille de navigation inférieure : 5 vues (Inscription, Boutique, Paiement,
    Tableaux, Messagerie). Un seul panneau est affiché à la fois (voir app.js).
-->
<div class="view-sheet" id="viewSheet" hidden>
    <div class="view-sheet-backdrop" data-close-view></div>

    <!-- Inscription / Connexion -->
    <section class="view-panel" data-view="inscription" role="dialog" aria-modal="true" aria-labelledby="viewTitle-inscription">
        <header class="panel-head">
            <div>
                <span class="panel-eyebrow" data-i18n="reg.eyebrow">Espace personnel</span>
                <h2 id="viewTitle-inscription" data-i18n="reg.title">Inscription</h2>
                <p data-i18n="reg.sub">Rejoignez la communauté immobilière ivoirienne en 2 minutes.</p>
            </div>
            <button type="button" class="sheet-close" data-close-view aria-label="Fermer" data-i18n-aria-label="modal.close">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
        </header>

        <!-- Bascule inscription / connexion -->
        <div class="auth-switch" role="tablist" aria-label="Mode d'accès">
            <button type="button" class="auth-switch-btn is-active" data-auth-mode="register" role="tab" aria-selected="true">
                <i class="fa-solid fa-user-plus" aria-hidden="true"></i>
                <span data-i18n="reg.modeRegister">Créer un compte</span>
            </button>
            <button type="button" class="auth-switch-btn" data-auth-mode="login" role="tab" aria-selected="false">
                <i class="fa-solid fa-right-to-bracket" aria-hidden="true"></i>
                <span data-i18n="reg.modeLogin">Se connecter</span>
            </button>
        </div>

        <!-- Choix du rôle (inscription uniquement) -->
        <div class="reg-register-only">
            <p class="reg-label" id="regRoleLabel" data-i18n="reg.roleLabel">Je m'inscris en tant que</p>
            <div class="role-tabs" role="tablist" aria-labelledby="regRoleLabel">
                <button type="button" class="role-tab is-active" data-reg-role="bailleur" role="tab" aria-selected="true">
                    <span class="role-tab-icon" aria-hidden="true"><i class="fa-solid fa-house-chimney"></i></span>
                    <span class="role-tab-text">
                        <strong data-i18n="reg.roleBailleur">Bailleur</strong>
                        <small data-i18n="reg.roleBailleurSub">Propriétaire</small>
                    </span>
                </button>
                <button type="button" class="role-tab" data-reg-role="agence" role="tab" aria-selected="false">
                    <span class="role-tab-icon" aria-hidden="true"><i class="fa-solid fa-building"></i></span>
                    <span class="role-tab-text">
                        <strong data-i18n="reg.roleAgence">Agence</strong>
                        <small data-i18n="reg.roleAgenceSub">Professionnel</small>
                    </span>
                </button>
                <button type="button" class="role-tab" data-reg-role="locataire" role="tab" aria-selected="false">
                    <span class="role-tab-icon" aria-hidden="true"><i class="fa-solid fa-key"></i></span>
                    <span class="role-tab-text">
                        <strong data-i18n="reg.roleLocataire">Locataire</strong>
                        <small data-i18n="reg.roleLocataireSub">Chercheur</small>
                    </span>
                </button>
            </div>
            <p class="role-hint" id="roleHint" data-i18n="reg.hint.bailleur">Publiez vos biens et suivez vos loyers en toute simplicité.</p>
        </div>

        <!-- Formulaire d'inscription -->
        <form class="reg-form reg-register-only" id="registerForm" novalidate>
            <div class="reg-grid">
                <label class="field field-full">
                    <span data-i18n="reg.fullName">Nom complet</span>
                    <input type="text" id="regName" name="name" autocomplete="name" required
                           data-i18n-placeholder="reg.fullNamePh" placeholder="Ex : Awa Koné">
                    <em class="field-error" data-error-for="regName" hidden></em>
                </label>

                <label class="field">
                    <span data-i18n="reg.phone">Téléphone</span>
                    <span class="input-prefix">
                        <span class="prefix" aria-hidden="true">+225</span>
                        <input type="tel" id="regPhone" name="phone" inputmode="tel" autocomplete="tel" required
                               data-i18n-placeholder="reg.phonePh" placeholder="07 08 45 12 90">
                    </span>
                    <em class="field-error" data-error-for="regPhone" hidden></em>
                </label>

                <label class="field">
                    <span data-i18n="reg.cni">N° CNI / Passeport</span>
                    <input type="text" id="regCni" name="cni" required
                           data-i18n-placeholder="reg.cniPh" placeholder="CI00123456789">
                    <em class="field-error" data-error-for="regCni" hidden></em>
                </label>

                <label class="field">
                    <span data-i18n="reg.commune">Commune</span>
                    <select id="regCommune" name="commune" required>
                        <option value="" data-i18n="reg.communePh">Choisir une commune</option>
                        <?php foreach ($regCommunes as $regCommune): ?>
                            <option value="<?= e($regCommune) ?>"><?= e($regCommune) ?></option>
                        <?php endforeach; ?>
                    </select>
                    <em class="field-error" data-error-for="regCommune" hidden></em>
                </label>

                <label class="field">
                    <span data-i18n="reg.quartier">Quartier</span>
                    <input type="text" id="regQuartier" name="quartier" required
                           data-i18n-placeholder="reg.quartierPh" placeholder="Ex : Riviera Golf">
                    <em class="field-error" data-error-for="regQuartier" hidden></em>
                </label>

                <label class="field">
                    <span data-i18n="reg.lot">N° de lot</span>
                    <input type="text" id="regLot" name="lot" inputmode="numeric" required
                           data-i18n-placeholder="reg.lotPh" placeholder="Ex : 142">
                    <em class="field-error" data-error-for="regLot" hidden></em>
                </label>

                <label class="field">
                    <span data-i18n="reg.ilot">N° d'îlot</span>
                    <input type="text" id="regIlot" name="ilot" inputmode="numeric" required
                           data-i18n-placeholder="reg.ilotPh" placeholder="Ex : 27">
                    <em class="field-error" data-error-for="regIlot" hidden></em>
                </label>

                <label class="field field-full">
                    <span data-i18n="reg.password">Mot de passe</span>
                    <span class="input-affix">
                        <input type="password" id="regPassword" name="password" autocomplete="new-password"
                               required minlength="8" data-i18n-placeholder="reg.passwordPh" placeholder="8 caractères minimum">
                        <button type="button" class="affix-btn" data-toggle-password="regPassword"
                                data-i18n-title="reg.showPassword" data-i18n-aria-label="reg.showPassword"
                                title="Afficher le mot de passe" aria-label="Afficher le mot de passe">
                            <i class="fa-solid fa-eye" aria-hidden="true"></i>
                        </button>
                    </span>
                    <em class="field-error" data-error-for="regPassword" hidden></em>
                </label>
            </div>

            <!-- Téléversements -->
            <div class="upload-grid">
                <div class="upload" data-upload="photo">
                    <input type="file" class="upload-input" id="regPhoto" name="photo"
                           accept="image/png,image/jpeg,image/webp" hidden>
                    <button type="button" class="upload-drop" data-upload-trigger="regPhoto">
                        <span class="upload-icon" aria-hidden="true"><i class="fa-solid fa-camera-retro"></i></span>
                        <span class="upload-text">
                            <strong data-i18n="reg.photo">Photo de profil</strong>
                            <small data-i18n="reg.photoHint">JPG ou PNG · 2 Mo max</small>
                        </span>
                        <span class="upload-cta" data-i18n="reg.choose">Choisir</span>
                    </button>
                    <div class="upload-preview" hidden>
                        <span class="upload-thumb-wrap"><img class="upload-thumb" alt=""></span>
                        <span class="upload-file">
                            <strong class="upload-file-name"></strong>
                            <small class="upload-file-meta"></small>
                        </span>
                        <button type="button" class="upload-remove" data-upload-remove
                                data-i18n-title="reg.remove" data-i18n-aria-label="reg.remove" title="Retirer" aria-label="Retirer">
                            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                        </button>
                    </div>
                </div>

                <div class="upload" data-upload="doc">
                    <input type="file" class="upload-input" id="regDoc" name="document"
                           accept="image/png,image/jpeg,image/webp,application/pdf" hidden>
                    <button type="button" class="upload-drop" data-upload-trigger="regDoc">
                        <span class="upload-icon" aria-hidden="true"><i class="fa-solid fa-id-card"></i></span>
                        <span class="upload-text">
                            <strong data-i18n="reg.doc">Pièce d'identité</strong>
                            <small data-i18n="reg.docHint">CNI ou passeport · JPG, PNG ou PDF</small>
                        </span>
                        <span class="upload-cta" data-i18n="reg.choose">Choisir</span>
                    </button>
                    <div class="upload-preview" hidden>
                        <span class="upload-thumb-wrap"><img class="upload-thumb" alt=""></span>
                        <span class="upload-file">
                            <strong class="upload-file-name"></strong>
                            <small class="upload-file-meta"></small>
                        </span>
                        <button type="button" class="upload-remove" data-upload-remove
                                data-i18n-title="reg.remove" data-i18n-aria-label="reg.remove" title="Retirer" aria-label="Retirer">
                            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                        </button>
                    </div>
                </div>
            </div>

            <label class="reg-consent">
                <input type="checkbox" id="regConsent" name="consent" required>
                <span data-i18n="reg.consent">J'accepte les conditions d'utilisation et la politique de confidentialité.</span>
            </label>
            <em class="field-error" data-error-for="regConsent" hidden></em>

            <button type="submit" class="btn btn-orange btn-block reg-submit">
                <i class="fa-solid fa-user-plus" aria-hidden="true"></i>
                <span data-i18n="reg.submit">Créer mon compte</span>
            </button>
        </form>

        <!-- Carte statut KYC (affichée après soumission de l'inscription) -->
        <div class="kyc-status-card" id="kycStatusCard" hidden>
            <div class="kyc-card-head">
                <span class="kyc-card-icon" aria-hidden="true"><i class="fa-solid fa-shield-halved"></i></span>
                <div>
                    <p class="kyc-card-title" data-i18n="kyc.profileCard">Statut de vérification d'identité</p>
                    <p class="kyc-card-sub" data-i18n="kyc.progressTimeline">Progression de la vérification</p>
                </div>
            </div>

            <div class="kyc-badge-row">
                <span class="kyc-badge is-pending" id="kycBadge">
                    <i class="fa-solid fa-clock" aria-hidden="true"></i>
                    <span id="kycBadgeText" data-i18n="kyc.pendingReview">En cours de vérification</span>
                </span>
            </div>

            <div class="kyc-applicant" aria-label="Applicant details">
                <div class="kyc-applicant-row"><span class="kyc-label" data-i18n="kyc.applicantName">Nom</span><strong id="kycApplicantName">—</strong></div>
                <div class="kyc-applicant-row"><span class="kyc-label" data-i18n="kyc.applicantRole">Rôle</span><strong id="kycApplicantRole">—</strong></div>
                <div class="kyc-applicant-row"><span class="kyc-label" data-i18n="kyc.applicantPhone">Téléphone</span><strong id="kycApplicantPhone">—</strong></div>
                <div class="kyc-applicant-row"><span class="kyc-label" data-i18n="kyc.applicantId">N° CNI / Passeport</span><strong id="kycApplicantId">—</strong></div>
            </div>

            <div class="kyc-timeline" role="list" aria-label="KYC timeline">
                <div class="kyc-timeline-step is-done" data-step="1" role="listitem">
                    <span class="kyc-step-dot" aria-hidden="true"><i class="fa-solid fa-check"></i></span>
                    <span class="kyc-step-label" data-i18n="kyc.step1">1. Document téléversé</span>
                </div>
                <div class="kyc-timeline-step is-current" data-step="2" role="listitem">
                    <span class="kyc-step-dot" aria-hidden="true"><i class="fa-solid fa-hourglass-half"></i></span>
                    <span class="kyc-step-label" data-i18n="kyc.step2">2. Vérification admin</span>
                </div>
                <div class="kyc-timeline-step" data-step="3" role="listitem">
                    <span class="kyc-step-dot" aria-hidden="true"><i class="fa-solid fa-circle"></i></span>
                    <span class="kyc-step-label" data-i18n="kyc.step3">3. Compte vérifié</span>
                </div>
            </div>

            <div class="kyc-actions">
                <button type="button" class="btn btn-ghost btn-block" id="kycRegisterAnother" data-i18n="kyc.registerAnother">Inscrire un autre compte</button>
            </div>
        </div>

        <!-- Formulaire de connexion -->
        <form class="reg-form reg-login-only" id="loginForm" novalidate hidden>
            <div class="reg-grid">
                <label class="field field-full">
                    <span data-i18n="reg.phone">Téléphone</span>
                    <span class="input-prefix">
                        <span class="prefix" aria-hidden="true">+225</span>
                        <input type="tel" id="loginPhone" name="login-phone" inputmode="tel" autocomplete="tel" required
                               data-i18n-placeholder="reg.phonePh" placeholder="07 08 45 12 90">
                    </span>
                    <em class="field-error" data-error-for="loginPhone" hidden></em>
                </label>

                <label class="field field-full">
                    <span data-i18n="reg.password">Mot de passe</span>
                    <span class="input-affix">
                        <input type="password" id="loginPassword" name="login-password" autocomplete="current-password"
                               required data-i18n-placeholder="reg.passwordPh" placeholder="8 caractères minimum">
                        <button type="button" class="affix-btn" data-toggle-password="loginPassword"
                                data-i18n-title="reg.showPassword" data-i18n-aria-label="reg.showPassword"
                                title="Afficher le mot de passe" aria-label="Afficher le mot de passe">
                            <i class="fa-solid fa-eye" aria-hidden="true"></i>
                        </button>
                    </span>
                    <em class="field-error" data-error-for="loginPassword" hidden></em>
                </label>
            </div>

            <button type="submit" class="btn btn-green btn-block reg-submit">
                <i class="fa-solid fa-right-to-bracket" aria-hidden="true"></i>
                <span data-i18n="reg.login">Se connecter</span>
            </button>
        </form>

        <p class="hint reg-foot" data-i18n="reg.hint">Un numéro de téléphone ivoirien (+225) suffit pour créer un compte. Aucun frais d'inscription.</p>
    </section>

    <!-- Boutique -->
    <section class="view-panel" data-view="boutique" role="dialog" aria-modal="true" aria-labelledby="viewTitle-boutique">
        <header class="panel-head">
            <div>
                <span class="panel-eyebrow" data-i18n="shop.eyebrow">Visibilité</span>
                <h2 id="viewTitle-boutique" data-i18n="shop.title">Boutique</h2>
                <p data-i18n="shop.sub">Boostez vos annonces et vendez plus vite.</p>
            </div>
            <button type="button" class="sheet-close" data-close-view aria-label="Fermer" data-i18n-aria-label="modal.close">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
        </header>

        <div class="panel-stack">
            <div class="panel-row">
                <span class="pr-icon" aria-hidden="true"><i class="fa-solid fa-bolt"></i></span>
                <div class="pr-main">
                    <strong data-i18n="shop.boost7.title">Boost 7 jours — 5 000 FCFA</strong>
                    <span data-i18n="shop.boost7.text">5× plus de vues · badge « Recommandé »</span>
                </div>
                <button type="button" class="btn btn-orange btn-mini" data-boost="boost7" data-i18n="shop.choose">Choisir</button>
            </div>

            <div class="panel-row">
                <span class="pr-icon" aria-hidden="true"><i class="fa-solid fa-star"></i></span>
                <div class="pr-main">
                    <strong data-i18n="shop.featured.title">Vedette 30 jours — 15 000 FCFA</strong>
                    <span data-i18n="shop.featured.text">En tête du catalogue et des recherches</span>
                </div>
                <button type="button" class="btn btn-ghost btn-mini" data-boost="featured30" data-i18n="shop.choose">Choisir</button>
            </div>

            <div class="panel-row">
                <span class="pr-icon" aria-hidden="true"><i class="fa-solid fa-building"></i></span>
                <div class="pr-main">
                    <strong data-i18n="shop.agency.title">Pack Agence — 45 000 FCFA/mois</strong>
                    <span data-i18n="shop.agency.text">Annonces illimitées, 5 agents, statistiques avancées</span>
                </div>
                <button type="button" class="btn btn-ghost btn-mini" data-boost="agency" data-i18n="shop.choose">Choisir</button>
            </div>
        </div>

        <p class="hint" data-i18n="shop.note">Les boosts sont activés immédiatement après le paiement Mobile Money.</p>
    </section>

    <!-- Paiement -->
    <section class="view-panel" data-view="paiement" role="dialog" aria-modal="true" aria-labelledby="viewTitle-paiement">
        <header class="panel-head">
            <div>
                <span class="panel-eyebrow" data-i18n="pay.eyebrow">Portefeuille</span>
                <h2 id="viewTitle-paiement" data-i18n="pay.title">Paiement</h2>
                <p data-i18n="pay.sub">Rechargez et payez en quelques secondes, en FCFA.</p>
            </div>
            <button type="button" class="sheet-close" data-close-view aria-label="Fermer" data-i18n-aria-label="modal.close">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
        </header>

        <div class="wallet-card">
            <span class="w-icon" aria-hidden="true"><i class="fa-solid fa-wallet"></i></span>
            <div>
                <strong id="walletBalance">25 000 FCFA</strong>
                <span data-i18n="pay.balanceNote">Solde disponible · portefeuille IMMO-WORLD</span>
            </div>
            <button type="button" class="btn btn-orange btn-mini" data-wallet-topup data-i18n="pay.recharge">Recharger</button>
        </div>

        <!-- Sous-onglets paiement : Portefeuille / Envoyer-Payer -->
        <div class="seg-toggle pay-tabs" role="tablist" aria-label="Payment sections">
            <button type="button" class="seg-btn is-active" role="tab" aria-selected="true" data-pay-tab-btn="wallet">
                <i class="fa-solid fa-wallet" aria-hidden="true"></i>
                <span data-i18n="pay.tab.wallet">Portefeuille</span>
            </button>
            <button type="button" class="seg-btn" role="tab" aria-selected="false" data-pay-tab-btn="transfer">
                <i class="fa-solid fa-paper-plane" aria-hidden="true"></i>
                <span data-i18n="pay.tab.transfer">Envoyer / Payer</span>
            </button>
        </div>

        <!-- Onglet : Portefeuille & moyens de paiement (existant, conservé) -->
        <div class="pay-tab-panel" data-pay-tab="wallet">
            <div class="panel-stack">
                <div class="panel-row">
                    <span class="pr-icon pay-orange" aria-hidden="true"><i class="fa-solid fa-mobile-screen-button"></i></span>
                    <div class="pr-main"><strong>Orange Money</strong><span data-i18n="pay.mainAccount">07 XX XX XX XX · compte principal</span></div>
                    <span class="status-chip is-on" data-i18n="pay.connected">Connecté</span>
                </div>
                <div class="panel-row">
                    <span class="pr-icon pay-mtn" aria-hidden="true"><i class="fa-solid fa-mobile-screen-button"></i></span>
                    <div class="pr-main"><strong>MTN MoMo</strong><span data-i18n="pay.mtnNote">Paiement marchand sécurisé</span></div>
                    <span class="status-chip is-on" data-pay-chip="mtn" data-i18n="pay.connected" hidden>Connecté</span>
                    <button type="button" class="btn btn-ghost btn-mini" data-pay-connect="mtn" data-i18n="pay.connect">Connecter</button>
                </div>
                <div class="panel-row">
                    <span class="pr-icon pay-wave" aria-hidden="true"><i class="fa-solid fa-wave-square"></i></span>
                    <div class="pr-main"><strong>Wave</strong><span data-i18n="pay.waveNote">Sans frais, transfert instantané</span></div>
                    <span class="status-chip is-on" data-pay-chip="wave" data-i18n="pay.connected" hidden>Connecté</span>
                    <button type="button" class="btn btn-ghost btn-mini" data-pay-connect="wave" data-i18n="pay.connect">Connecter</button>
                </div>
                <div class="panel-row">
                    <span class="pr-icon" aria-hidden="true"><i class="fa-solid fa-credit-card"></i></span>
                    <div class="pr-main"><strong data-i18n="pay.card">Carte bancaire</strong><span id="cardRowNote" data-i18n="pay.cardNote">Visa · Mastercard, paiement 3D Secure</span></div>
                    <button type="button" class="btn btn-ghost btn-mini" data-card-add data-i18n="pay.add">Ajouter</button>
                </div>
            </div>

            <p class="hint" data-i18n="pay.note">Transactions chiffrées. Aucun numéro de carte n'est stocké sur nos serveurs.</p>
        </div>

        <!-- Onglet : Envoyer / Payer (P2P + B2B) -->
        <div class="pay-tab-panel" data-pay-tab="transfer" hidden>
            <div class="transfer-card">
                <div class="transfer-card-head">
                    <h3 data-i18n="transfer.title">Envoyer / Payer</h3>
                    <p data-i18n="transfer.sub">Transférez en FCFA vers une personne ou une entreprise vérifiée.</p>
                </div>

                <div class="field-label" data-i18n="transfer.type">Type de transfert</div>
                <div class="transfer-type-toggle" role="radiogroup" aria-label="Transfer type">
                    <button type="button" class="transfer-type-btn is-active" data-transfer-type="p2p" aria-pressed="true">
                        <i class="fa-solid fa-user" aria-hidden="true"></i>
                        <span data-i18n="transfer.type.p2p">Particulier (Loyer / P2P)</span>
                    </button>
                    <button type="button" class="transfer-type-btn" data-transfer-type="b2b" aria-pressed="false">
                        <i class="fa-solid fa-building" aria-hidden="true"></i>
                        <span data-i18n="transfer.type.b2b">Entreprise (Agence / Services)</span>
                    </button>
                </div>

                <!-- Destinataire P2P -->
                <div class="transfer-recipient" data-recipient="p2p">
                    <label class="field">
                        <span data-i18n="transfer.recipient.p2p">Numéro +225 ou identifiant IMMO-WORLD</span>
                        <input type="text" id="transferP2pTo" autocomplete="off" placeholder="+225 07 00 00 00 00" data-i18n-placeholder="transfer.recipient.p2pPh">
                        <em class="field-error" data-error-for="transferP2pTo" hidden></em>
                    </label>
                    <div class="transfer-suggestions" id="transferSuggestions" aria-label="Suggestions"></div>
                </div>

                <!-- Destinataire B2B -->
                <div class="transfer-recipient" data-recipient="b2b" hidden>
                    <label class="field">
                        <span data-i18n="transfer.recipient.b2b">Entreprise vérifiée</span>
                        <select id="transferB2bTo">
                            <option value="" data-i18n="transfer.recipient.b2bPh">Choisir une entreprise</option>
                            <option value="agence-ivoire-immo">Agence Ivoire Immo · Agence immobilière</option>
                            <option value="abidjan-clim">Abidjan Clim &amp; Maintenance · Prestataire</option>
                            <option value="cie-sodeci">CIE / SODECI Services · Utilités</option>
                        </select>
                        <em class="field-error" data-error-for="transferB2bTo" hidden></em>
                    </label>
                </div>

                <label class="field">
                    <span data-i18n="transfer.amount">Montant (FCFA)</span>
                    <input type="text" id="transferAmount" inputmode="numeric" placeholder="Ex : 150 000" data-i18n-placeholder="transfer.amountPh">
                    <em class="field-error" data-error-for="transferAmount" hidden></em>
                </label>

                <label class="field">
                    <span data-i18n="transfer.note">Référence / Note</span>
                    <input type="text" id="transferNote" maxlength="80" placeholder="Ex : Loyer Novembre - Apt 201" data-i18n-placeholder="transfer.notePh">
                </label>

                <div class="field-label" data-i18n="transfer.method">Moyen de paiement</div>
                <div class="pay-choice" id="transferMethodList" data-methods="transfer">
                    <button type="button" class="pay-choice-btn is-selected" data-method="wallet">
                        <span class="pr-icon pay-wallet" aria-hidden="true"><i class="fa-solid fa-wallet"></i></span>
                        <span class="pay-choice-main"><strong data-i18n="transfer.method.wallet">Portefeuille IMMO-WORLD</strong><span id="transferWalletNote" data-i18n="transfer.method.walletNote">Débit immédiat du solde</span></span>
                        <i class="fa-solid fa-circle-check pay-choice-check" aria-hidden="true"></i>
                    </button>
                    <button type="button" class="pay-choice-btn" data-method="orange">
                        <span class="pr-icon pay-orange" aria-hidden="true"><i class="fa-solid fa-mobile-screen-button"></i></span>
                        <span class="pay-choice-main"><strong>Orange Money</strong><span data-i18n="transfer.method.mobileFee">Frais simulés 1%</span></span>
                        <i class="fa-solid fa-circle-check pay-choice-check" aria-hidden="true"></i>
                    </button>
                    <button type="button" class="pay-choice-btn" data-method="mtn">
                        <span class="pr-icon pay-mtn" aria-hidden="true"><i class="fa-solid fa-mobile-screen-button"></i></span>
                        <span class="pay-choice-main"><strong>MTN MoMo</strong><span data-i18n="transfer.method.mobileFee">Frais simulés 1%</span></span>
                        <i class="fa-solid fa-circle-check pay-choice-check" aria-hidden="true"></i>
                    </button>
                    <button type="button" class="pay-choice-btn" data-method="wave">
                        <span class="pr-icon pay-wave" aria-hidden="true"><i class="fa-solid fa-wave-square"></i></span>
                        <span class="pay-choice-main"><strong>Wave</strong><span data-i18n="transfer.method.mobileFee">Frais simulés 1%</span></span>
                        <i class="fa-solid fa-circle-check pay-choice-check" aria-hidden="true"></i>
                    </button>
                    <button type="button" class="pay-choice-btn" data-method="card">
                        <span class="pr-icon" aria-hidden="true"><i class="fa-solid fa-credit-card"></i></span>
                        <span class="pay-choice-main"><strong data-i18n="pay.card">Carte bancaire</strong><span data-i18n="transfer.method.mobileFee">Frais simulés 1%</span></span>
                        <i class="fa-solid fa-circle-check pay-choice-check" aria-hidden="true"></i>
                    </button>
                </div>
                <em class="field-error" data-error-for="transferMethod" hidden></em>

                <div class="transfer-breakdown" id="transferBreakdown" aria-live="polite">
                    <div class="transfer-breakdown-row"><span data-i18n="transfer.fee">Frais</span><strong id="transferFeeValue">0 FCFA</strong></div>
                    <div class="transfer-breakdown-row is-total"><span data-i18n="transfer.total">Total débité</span><strong id="transferTotalValue">0 FCFA</strong></div>
                </div>

                <div class="modal-actions">
                    <button type="button" class="btn btn-orange btn-block" id="transferContinueBtn" data-i18n="transfer.continue">Continuer</button>
                </div>

                <!-- Confirmation PIN / OTP (inline, démo front) -->
                <div class="transfer-pin" id="transferPinBox" hidden>
                    <div class="transfer-pin-head">
                        <span class="transfer-pin-icon" aria-hidden="true"><i class="fa-solid fa-shield-halved"></i></span>
                        <div>
                            <strong data-i18n="transfer.pin.title">Confirmer avec le code PIN</strong>
                            <p data-i18n="transfer.pin.sub">Saisissez n'importe quel code à 4 chiffres (démo).</p>
                        </div>
                    </div>
                    <label class="field">
                        <span data-i18n="transfer.pin.label">Code PIN / OTP (4 chiffres)</span>
                        <input type="password" id="transferPinInput" inputmode="numeric" maxlength="4" autocomplete="one-time-code" placeholder="••••">
                        <em class="field-error" data-error-for="transferPin" hidden></em>
                    </label>
                    <div class="modal-actions">
                        <button type="button" class="btn btn-ghost" id="transferPinCancel" data-i18n="modal.cancel">Annuler</button>
                        <button type="button" class="btn btn-orange" id="transferPinConfirm" data-i18n="transfer.pin.confirm">Confirmer le paiement</button>
                    </div>
                </div>
            </div>

            <!-- Historique des transactions -->
            <div class="txn-section">
                <div class="txn-head">
                    <div>
                        <h3 data-i18n="txn.title">Transactions récentes</h3>
                        <p class="manage-summary" data-i18n="txn.sub">Historique de vos envois, réceptions et recharges.</p>
                    </div>
                </div>
                <div class="txn-filters" role="tablist" aria-label="Transaction filters">
                    <button type="button" class="txn-filter is-active" data-txn-filter="all" data-i18n="txn.filter.all">Tout</button>
                    <button type="button" class="txn-filter" data-txn-filter="sent" data-i18n="txn.filter.sent">Envoyés</button>
                    <button type="button" class="txn-filter" data-txn-filter="received" data-i18n="txn.filter.received">Reçus</button>
                    <button type="button" class="txn-filter" data-txn-filter="topup" data-i18n="txn.filter.topup">Recharges</button>
                </div>
                <div class="txn-list" id="txnList"></div>
            </div>
        </div>
    </section>

    <!-- Gestion des biens & des unités -->
    <section class="view-panel" data-view="gestion" role="dialog" aria-modal="true" aria-labelledby="viewTitle-gestion">
        <header class="panel-head">
            <div>
                <span class="panel-eyebrow" data-i18n="manage.eyebrow">Gestion locative</span>
                <h2 id="viewTitle-gestion" data-i18n="manage.title">Gestion</h2>
                <p data-i18n="manage.sub">Gérez vos biens et leurs unités en un coup d'œil.</p>
            </div>
            <button type="button" class="sheet-close" data-close-view aria-label="Fermer" data-i18n-aria-label="modal.close">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
        </header>

        <!-- Sous-onglets : Biens & unités · Suivi des loyers · Maintenance · Dépenses · KYC Admin -->
        <div class="seg-toggle manage-tabs" role="tablist" aria-label="Sections de gestion" data-i18n-aria-label="manage.tabsLabel">
            <button type="button" class="seg-btn is-active" role="tab" aria-selected="true" data-manage-tab-btn="properties">
                <i class="fa-solid fa-building" aria-hidden="true"></i>
                <span data-i18n="manage.tab.properties">Biens &amp; unités</span>
            </button>
            <button type="button" class="seg-btn" role="tab" aria-selected="false" data-manage-tab-btn="ledger">
                <i class="fa-solid fa-table-list" aria-hidden="true"></i>
                <span data-i18n="manage.tab.ledger">Suivi des loyers</span>
            </button>
            <button type="button" class="seg-btn" role="tab" aria-selected="false" data-manage-tab-btn="maintenance">
                <i class="fa-solid fa-screwdriver-wrench" aria-hidden="true"></i>
                <span data-i18n="manage.tab.maintenance">Maintenance</span>
            </button>
            <button type="button" class="seg-btn" role="tab" aria-selected="false" data-manage-tab-btn="expenses">
                <i class="fa-solid fa-receipt" aria-hidden="true"></i>
                <span data-i18n="manage.tab.expenses">Dépenses</span>
            </button>
            <button type="button" class="seg-btn" role="tab" aria-selected="false" data-manage-tab-btn="kyc">
                <i class="fa-solid fa-shield-halved" aria-hidden="true"></i>
                <span data-i18n="manage.tab.kyc">Vérifications KYC</span>
                <span class="manage-tab-badge" data-i18n="kycAdmin.demoBadge">Démo</span>
            </button>
        </div>

        <!-- Onglet : Biens & unités -->
        <div class="manage-tab-panel is-active" data-manage-tab="properties">
        <div class="stat-grid">
            <div class="stat-tile accent-orange"><strong>42</strong><span data-i18n="manage.stat.active">Annonces en ligne</span></div>
            <div class="stat-tile"><strong>12 840</strong><span data-i18n="manage.stat.views">Vues cette semaine</span></div>
            <div class="stat-tile accent-green"><strong>316</strong><span data-i18n="manage.stat.contacts">Contacts reçus</span></div>
            <div class="stat-tile"><strong>8</strong><span data-i18n="manage.stat.visits">Visites planifiées</span></div>
        </div>

        <div class="spark-wrap">
            <div class="spark-title"><span data-i18n="manage.spark.title">Vues des 7 derniers jours</span><span>+18 %</span></div>
            <div class="spark" aria-hidden="true">
                <i style="--h: 38%"></i>
                <i style="--h: 55%"></i>
                <i style="--h: 46%"></i>
                <i style="--h: 68%"></i>
                <i style="--h: 60%"></i>
                <i style="--h: 82%"></i>
                <i style="--h: 96%"></i>
            </div>
        </div>

        <!-- Portefeuille : grille de biens + action « Ajouter un bien » -->
        <div class="manage-head">
            <div class="manage-head-main">
                <h3 data-i18n="manage.mine">Mes biens</h3>
                <p class="manage-summary" id="manageSummary"></p>
            </div>
            <button type="button" class="btn btn-orange btn-mini" data-open-add-property>
                <i class="fa-solid fa-plus" aria-hidden="true"></i>
                <span data-i18n="manage.add">Ajouter un bien</span>
            </button>
        </div>

        <div class="manage-grid" id="manageGrid">
            <?php foreach ($managedProperties as $managedProperty): ?>
                <?php render_managed_property_card($managedProperty); ?>
            <?php endforeach; ?>
        </div>

        <div class="manage-empty" id="manageEmpty" hidden>
            <span class="manage-empty-icon" aria-hidden="true"><i class="fa-solid fa-building-circle-exclamation"></i></span>
            <h3 data-i18n="manage.empty.title">Aucun bien enregistré</h3>
            <p data-i18n="manage.empty.text">Ajoutez votre premier bien pour suivre ses unités et ses loyers.</p>
            <button type="button" class="btn btn-orange" data-open-add-property>
                <i class="fa-solid fa-plus" aria-hidden="true"></i>
                <span data-i18n="manage.add">Ajouter un bien</span>
            </button>
        </div>

        <!-- Locataires (ajoutés via l'en-tête « + Locataire ») -->
        <div class="manage-head" id="tenantHead" hidden>
            <div class="manage-head-main">
                <h3 data-i18n="tenant.listTitle">Locataires</h3>
                <p class="manage-summary" id="tenantSummary"></p>
            </div>
            <button type="button" class="btn btn-green btn-mini" data-open-tenant>
                <i class="fa-solid fa-plus" aria-hidden="true"></i>
                <span data-i18n="tenant.add">Ajouter un locataire</span>
            </button>
        </div>
        <div class="panel-stack" id="tenantList" hidden></div>

        <div class="panel-stack">
            <div class="panel-row">
                <span class="pr-icon" aria-hidden="true"><i class="fa-solid fa-chart-line"></i></span>
                <div class="pr-main"><strong>Villa Riviera Golf</strong><span data-i18n="manage.row.villaMeta">2 140 vues · 36 contacts · 3 visites</span></div>
                <span class="status-chip is-on">Top</span>
            </div>
            <div class="panel-row">
                <span class="pr-icon" aria-hidden="true"><i class="fa-solid fa-envelope-open-text"></i></span>
                <div class="pr-main"><strong data-i18n="manage.row.newMessages">5 nouveaux messages</strong><span data-i18n="manage.row.lastContact">Dernier contact il y a 12 min</span></div>
                <button type="button" class="btn btn-ghost btn-mini" data-open-view="messagerie" data-i18n="manage.open">Ouvrir</button>
            </div>
        </div>

        </div><!-- /onglet Biens & unités -->

        <!-- Onglet : Suivi des loyers (matrice de recouvrement) -->
        <div class="manage-tab-panel" data-manage-tab="ledger" hidden>
            <div class="manage-head">
                <div class="manage-head-main">
                    <h3 data-i18n="ledger.title">Suivi des loyers</h3>
                    <p class="manage-summary" data-i18n="ledger.sub">Matrice de recouvrement sur 12 mois · cliquez une case pour changer son statut.</p>
                </div>
            </div>

            <div class="ledger-kpis" id="ledgerKpis"></div>

            <p class="ledger-swipe-hint" data-i18n="ledger.swipe" aria-hidden="true">← Faites défiler les mois →</p>

            <div class="ledger-scroll" id="ledgerScroll">
                <table class="ledger-table">
                    <thead>
                        <tr id="ledgerHeadRow"></tr>
                    </thead>
                    <tbody id="ledgerBody"></tbody>
                </table>
            </div>

            <p class="ledger-hint" data-i18n="ledger.hint">Cliquez une case pour alterner : Payé → En attente → En retard → —</p>

            <div class="ledger-legend">
                <span class="ledger-legend-item"><i class="ledger-dot is-paid" aria-hidden="true"></i><span data-i18n="ledger.paid">Payé</span></span>
                <span class="ledger-legend-item"><i class="ledger-dot is-pending" aria-hidden="true"></i><span data-i18n="ledger.pending">En attente</span></span>
                <span class="ledger-legend-item"><i class="ledger-dot is-overdue" aria-hidden="true"></i><span data-i18n="ledger.overdue">En retard</span></span>
                <span class="ledger-legend-item"><i class="ledger-dot is-none" aria-hidden="true"></i><span data-i18n="ledger.none">—</span></span>
            </div>

            <div class="manage-empty" id="ledgerEmpty" hidden>
                <span class="manage-empty-icon" aria-hidden="true"><i class="fa-solid fa-table-list"></i></span>
                <h3 data-i18n="ledger.empty">Aucun locataire actif</h3>
                <p data-i18n="ledger.emptyHint">Ajoutez un locataire pour suivre ses loyers mois par mois.</p>
            </div>
        </div>

        <!-- Onglet : Maintenance (tickets d'intervention) -->
        <div class="manage-tab-panel" data-manage-tab="maintenance" hidden>
            <div class="manage-head">
                <div class="manage-head-main">
                    <h3 data-i18n="maint.title">Maintenance</h3>
                    <p class="manage-summary" id="ticketSummary"></p>
                </div>
                <button type="button" class="btn btn-orange btn-mini" data-new-ticket>
                    <i class="fa-solid fa-plus" aria-hidden="true"></i>
                    <span data-i18n="maint.add">Nouveau ticket</span>
                </button>
            </div>

            <div class="ticket-list" id="ticketList"></div>

            <div class="manage-empty" id="ticketEmpty" hidden>
                <span class="manage-empty-icon" aria-hidden="true"><i class="fa-solid fa-screwdriver-wrench"></i></span>
                <h3 data-i18n="maint.empty">Aucun ticket de maintenance</h3>
                <p data-i18n="maint.emptyHint">Créez un ticket pour signaler un problème dans une unité.</p>
            </div>
        </div>

        <!-- Onglet : Dépenses & rendement net (flux de trésorerie) -->
        <div class="manage-tab-panel" data-manage-tab="expenses" hidden>
            <div class="manage-head">
                <div class="manage-head-main">
                    <h3 data-i18n="exp.title">Dépenses &amp; rendement</h3>
                    <p class="manage-summary" id="expenseSummary"></p>
                </div>
                <button type="button" class="btn btn-orange btn-mini" data-toggle-expense-form
                        aria-expanded="false" aria-controls="expenseForm">
                    <i class="fa-solid fa-plus" aria-hidden="true"></i>
                    <span data-i18n="exp.add">Ajouter une dépense</span>
                </button>
            </div>

            <div class="expense-kpis" id="expenseKpis"></div>

            <!-- Formulaire repliable : les champs sont traduits via data-i18n. -->
            <form class="expense-form" id="expenseForm" novalidate hidden>
                <div class="expense-form-grid">
                    <label class="field">
                        <span data-i18n="exp.form.property">Bien / unité</span>
                        <select id="expenseProperty">
                            <option value="" data-i18n="exp.form.propertyPh">Choisir un bien</option>
                        </select>
                        <em class="field-error" data-error-for="expenseProperty" hidden></em>
                    </label>
                    <label class="field">
                        <span data-i18n="exp.form.category">Catégorie</span>
                        <select id="expenseCategory">
                            <option value="maintenance" data-i18n="exp.cat.maintenance">Entretien &amp; réparations</option>
                            <option value="utilities" data-i18n="exp.cat.utilities">Électricité / Eau (CIE/SODECI)</option>
                            <option value="security" data-i18n="exp.cat.security">Sécurité &amp; nettoyage</option>
                            <option value="tax" data-i18n="exp.cat.tax">Taxe foncière</option>
                            <option value="other" data-i18n="exp.cat.other">Autre</option>
                        </select>
                    </label>
                    <label class="field">
                        <span data-i18n="exp.form.amount">Montant (FCFA)</span>
                        <input type="text" id="expenseAmount" inputmode="numeric"
                               data-i18n-placeholder="exp.form.amountPh" placeholder="Ex : 85 000">
                        <em class="field-error" data-error-for="expenseAmount" hidden></em>
                    </label>
                    <label class="field">
                        <span data-i18n="exp.form.date">Date</span>
                        <input type="date" id="expenseDate">
                        <em class="field-error" data-error-for="expenseDate" hidden></em>
                    </label>
                    <label class="field expense-form-desc">
                        <span data-i18n="exp.form.desc">Description</span>
                        <input type="text" id="expenseDesc" maxlength="120"
                               data-i18n-placeholder="exp.form.descPh" placeholder="Ex : Facture CIE d'octobre">
                    </label>
                </div>
                <div class="modal-actions">
                    <button type="button" class="btn btn-ghost" data-toggle-expense-form data-i18n="modal.cancel">Annuler</button>
                    <button type="submit" class="btn btn-orange" data-i18n="exp.form.submit">Enregistrer la dépense</button>
                </div>
            </form>

            <p class="ledger-swipe-hint" data-i18n="exp.swipeHint" aria-hidden="true">← Faites défiler les dépenses →</p>
            <!-- Conteneur de défilement : le tableau reste dans la largeur du panneau
                 et la colonne AMOUNT / le bouton Supprimer ne sont jamais coupés. -->
            <div class="expense-table-scroll">
                <div class="expense-list" id="expenseList"></div>
            </div>

            <div class="manage-empty" id="expenseEmpty" hidden>
                <span class="manage-empty-icon" aria-hidden="true"><i class="fa-solid fa-receipt"></i></span>
                <h3 data-i18n="exp.empty">Aucune dépense enregistrée</h3>
                <p data-i18n="exp.emptyHint">Ajoutez une dépense pour calculer votre rendement net.</p>
            </div>
        </div>

        <!-- TODO [BACKEND RBAC]: Restrict KYC Admin tab and approve/reject actions to session.role === 'admin' -->
        <div class="manage-tab-panel" data-manage-tab="kyc" hidden>
            <div class="kyc-admin-banner" role="note">
                <span class="kyc-admin-banner-icon" aria-hidden="true"><i class="fa-solid fa-triangle-exclamation"></i></span>
                <p class="kyc-admin-banner-text" data-i18n="kycAdmin.banner">Mode Démo Admin — Prototype frontend uniquement. En production, cet espace est strictement réservé aux administrateurs authentifiés (role = 'admin').</p>
            </div>

            <div class="manage-head">
                <div class="manage-head-main">
                    <h3 data-i18n="kycAdmin.title">Vérifications KYC</h3>
                    <p class="manage-summary" id="kycAdminSummary"></p>
                </div>
            </div>

            <div class="kyc-admin-kpis" id="kycAdminKpis"></div>

            <div class="kyc-admin-filters" role="tablist" aria-label="KYC filters">
                <button type="button" class="txn-filter is-active" data-kyc-filter="all"><span data-i18n="kycAdmin.filter.all">Tous</span> <span class="kyc-filter-count" id="kycCountAll">0</span></button>
                <button type="button" class="txn-filter" data-kyc-filter="pending"><span data-i18n="kycAdmin.filter.pending">En attente</span> <span class="kyc-filter-count" id="kycCountPending">0</span></button>
                <button type="button" class="txn-filter" data-kyc-filter="verified"><span data-i18n="kycAdmin.filter.verified">Vérifiés</span> <span class="kyc-filter-count" id="kycCountVerified">0</span></button>
                <button type="button" class="txn-filter" data-kyc-filter="rejected"><span data-i18n="kycAdmin.filter.rejected">Rejetés</span> <span class="kyc-filter-count" id="kycCountRejected">0</span></button>
            </div>

            <div class="kyc-admin-list" id="kycAdminList"></div>

            <div class="manage-empty" id="kycAdminEmpty" hidden>
                <span class="manage-empty-icon" aria-hidden="true"><i class="fa-solid fa-folder-open"></i></span>
                <h3 data-i18n="kycAdmin.empty">Aucune soumission</h3>
                <p data-i18n="kycAdmin.emptyHint">Les nouvelles demandes d'inscription apparaîtront ici.</p>
            </div>
        </div>

        <!-- Données des biens (unités incluses) pour la gestion côté client. -->
        <script type="application/json" id="managedData"><?= json_encode(
            $managedProperties,
            JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT
        ) ?></script>
    </section>

    <!-- Messagerie -->
    <section class="view-panel" data-view="messagerie" role="dialog" aria-modal="true" aria-labelledby="viewTitle-messagerie">
        <header class="panel-head">
            <div>
                <span class="panel-eyebrow" data-i18n="inbox.eyebrow">Boîte de réception</span>
                <h2 id="viewTitle-messagerie" data-i18n="inbox.title">Messagerie</h2>
                <p data-i18n="inbox.sub">Échangez avec les agents et propriétaires vérifiés.</p>
            </div>
            <button type="button" class="sheet-close" data-close-view aria-label="Fermer" data-i18n-aria-label="modal.close">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
        </header>

        <div class="panel-stack" id="savedMessages" hidden></div>

        <div class="panel-stack">
            <div class="panel-row">
                <span class="pr-icon" aria-hidden="true"><i class="fa-solid fa-microphone-lines"></i></span>
                <div class="pr-main">
                    <strong>Fatou Diallo <span class="unread">1</span></strong>
                    <span data-i18n="inbox.preview.fatou">« Note vocale · 0:42 » · 2 h</span>
                </div>
                <button type="button" class="btn btn-ghost btn-mini" data-chat="Fatou Diallo" data-i18n="inbox.open">Ouvrir</button>
            </div>

            <div class="panel-row">
                <span class="pr-icon" aria-hidden="true"><i class="fa-solid fa-user-tie"></i></span>
                <div class="pr-main">
                    <strong>Awa Koné <span class="unread">2</span></strong>
                    <span data-i18n="inbox.preview.awa">« Le duplex est toujours disponible ? » · 12 min</span>
                </div>
                <button type="button" class="btn btn-orange btn-mini" data-chat="Awa Koné" data-i18n="inbox.open">Ouvrir</button>
            </div>

            <div class="panel-row">
                <span class="pr-icon" aria-hidden="true"><i class="fa-solid fa-user"></i></span>
                <div class="pr-main">
                    <strong>Yao Kouassi</strong>
                    <span data-i18n="inbox.preview.yao">« Je peux visiter samedi à 10h. » · 1 h</span>
                </div>
                <button type="button" class="btn btn-ghost btn-mini" data-chat="Yao Kouassi" data-i18n="inbox.open">Ouvrir</button>
            </div>

            <div class="panel-row">
                <span class="pr-icon" aria-hidden="true"><i class="fa-solid fa-building"></i></span>
                <div class="pr-main">
                    <strong>Agence Ivoire Immo</strong>
                    <span data-i18n="inbox.preview.agency">« Voici le dossier complet du bureau. » · hier</span>
                </div>
                <button type="button" class="btn btn-ghost btn-mini" data-chat="Agence Ivoire Immo" data-i18n="inbox.open">Ouvrir</button>
            </div>
        </div>

        <p class="hint" data-i18n="inbox.note">Les messages vocaux et pièces jointes sont chiffrés de bout en bout.</p>
    </section>
</div>
