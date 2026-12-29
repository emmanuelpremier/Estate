<?php
require_once __DIR__ . '/includes/data.php';
require_once __DIR__ . '/modules/property-card.php';

$pageTitle = "IMMO-WORLD — Immobilier en Côte d'Ivoire";
include __DIR__ . '/includes/header.php';
?>
<main id="top">

    <!-- ================= HERO + RECHERCHE ================= -->
    <section class="hero">
        <div class="hero-glow hero-glow-a" aria-hidden="true"></div>
        <div class="hero-glow hero-glow-b" aria-hidden="true"></div>

        <div class="container">
            <div class="hero-copy">
                <span class="eyebrow">
                    <i class="fa-solid fa-earth-africa" aria-hidden="true"></i>
                    <span data-i18n="hero.eyebrow">Plateforme immobilière — Côte d'Ivoire</span>
                </span>
                <div class="hero-title-mask">
                    <h1 data-i18n-html="hero.title">Trouvez votre prochain <span class="text-gradient">chez-vous</span> en toute confiance.</h1>
                </div>
                <p class="hero-sub" data-i18n="hero.sub">
                    Villas, appartements et bureaux vérifiés à Abidjan et partout au pays.
                    Contactez les agents en un clic et payez en FCFA, sans intermédiaire inutile.
                </p>

                <div class="hero-stats">
                    <div class="stat"><strong class="stat-value">1,240+</strong><span class="stat-label" data-i18n="hero.stat1">annonces vérifiées</span></div>
                    <div class="stat"><strong class="stat-value">18</strong><span class="stat-label" data-i18n="hero.stat2">villes couvertes</span></div>
                    <div class="stat"><strong class="stat-value">4.9/5</strong><span class="stat-label" data-i18n="hero.stat3">satisfaction clients</span></div>
                </div>
            </div>

            <form class="search-card" id="searchForm" autocomplete="off" aria-label="Rechercher un bien immobilier">
                <div class="search-grid">
                    <label class="field">
                        <span data-i18n="search.pays">Pays</span>
                        <select id="f-pays">
                            <?php foreach ($countries as $country): ?>
                                <option value="<?= e($country) ?>" <?= $country === "Côte d'Ivoire" ? 'selected' : '' ?>>
                                    <?= e($country) ?>
                                </option>
                            <?php endforeach; ?>
                        </select>
                    </label>

                    <label class="field">
                        <span data-i18n="search.ville">Ville</span>
                        <select id="f-ville">
                            <option value="" data-i18n="search.allCities">Toutes les villes</option>
                            <?php foreach ($cities as $city): ?>
                                <option value="<?= e($city) ?>">
                                    <?= e($city) ?>
                                </option>
                            <?php endforeach; ?>
                        </select>
                    </label>

                    <label class="field">
                        <span data-i18n="search.commune">Commune</span>
                        <select id="f-commune">
                            <option value="" data-i18n="search.allCommunes">Toutes les communes</option>
                            <?php foreach ($communes as $commune): ?>
                                <option value="<?= e($commune) ?>"><?= e($commune) ?></option>
                            <?php endforeach; ?>
                        </select>
                    </label>

                    <label class="field">
                        <span data-i18n="search.quartier">Quartier</span>
                        <input id="f-quartier" type="search"
                               placeholder="Ex : Riviera Golf"
                               data-i18n-placeholder="search.quartierPlaceholder">
                    </label>

                    <label class="field">
                        <span data-i18n="search.prix">Prix max</span>
                        <div class="price-input">
                            <input id="f-prix" type="number" min="0" step="25000" inputmode="numeric"
                                   placeholder="Ex : 500 000"
                                   data-i18n-placeholder="search.prixPlaceholder">
                            <span class="unit">FCFA</span>
                        </div>
                    </label>

                    <div class="search-actions">
                        <button class="btn btn-orange btn-search" type="submit">
                            <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                            <span data-i18n="search.submit">Rechercher</span>
                        </button>
                        <button class="reset-link" type="button" id="resetFilters" data-i18n="search.reset">Réinitialiser</button>
                    </div>
                </div>
            </form>

            <div class="trust-strip">
                <div class="trust-item">
                    <span class="t-icon" aria-hidden="true"><i class="fa-solid fa-shield-halved"></i></span>
                    <div>
                        <strong data-i18n="trust.1.title">Annonces vérifiées</strong>
                        <span data-i18n="trust.1.text">Documents contrôlés par nos agents</span>
                    </div>
                </div>
                <div class="trust-item">
                    <span class="t-icon" aria-hidden="true"><i class="fa-solid fa-mobile-screen-button"></i></span>
                    <div>
                        <strong data-i18n="trust.2.title">Paiement Mobile Money</strong>
                        <span data-i18n="trust.2.text">Orange, MTN, Wave &amp; carte bancaire</span>
                    </div>
                </div>
                <div class="trust-item">
                    <span class="t-icon" aria-hidden="true"><i class="fa-solid fa-headset"></i></span>
                    <div>
                        <strong data-i18n="trust.3.title">Assistance 7j/7</strong>
                        <span data-i18n="trust.3.text">Une équipe basée à Abidjan</span>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- ================= CATALOGUE ================= -->
    <section class="catalog" id="catalogue">
        <div class="container">
            <div class="section-head">
                <div>
                    <div class="section-title-mask">
                        <h2 data-i18n="catalog.title">Biens disponibles</h2>
                    </div>
                    <span class="section-accent-rule" aria-hidden="true"></span>
                    <p class="section-sub" aria-live="polite">
                        <span data-i18n="catalog.showingPre"></span>
                        <strong id="resultCount"><?= count($properties) ?></strong>
                        <span data-i18n="catalog.showingPost">biens trouvés</span>
                    </p>
                </div>

                <div class="catalog-controls">
                    <button type="button" class="btn btn-ghost btn-mini catalog-near-btn" id="nearMeBtn">
                        <i class="fa-solid fa-location-crosshairs" aria-hidden="true"></i>
                        <span data-i18n="catalog.nearMe">Utiliser ma position</span>
                    </button>
                    <div class="catalog-view-toggle" role="group" aria-label="View mode">
                        <button type="button" class="view-toggle-btn is-active" data-view-mode="list">
                            <i class="fa-solid fa-list" aria-hidden="true"></i>
                            <span data-i18n="catalog.view.list">Liste</span>
                        </button>
                        <button type="button" class="view-toggle-btn" data-view-mode="map">
                            <i class="fa-solid fa-map-location-dot" aria-hidden="true"></i>
                            <span data-i18n="catalog.view.map">Carte</span>
                        </button>
                    </div>
                </div>
            </div>

            <div class="chips catalog-chips" role="group" aria-label="Filtrer par type de transaction">
                <button type="button" class="chip is-active" data-type-filter="all" data-i18n="filter.all">Tout</button>
                <button type="button" class="chip" data-type-filter="vente" data-i18n="filter.sale">En vente</button>
                <button type="button" class="chip" data-type-filter="location" data-i18n="filter.rent">A louer</button>
            </div>
            </div>

            <div class="property-grid" id="propertyGrid">
                <?php foreach ($properties as $property): ?>
                    <?php render_property_card($property); ?>
                <?php endforeach; ?>
            </div>

            <div class="property-map-wrap" id="propertyMapWrap" hidden>
                <div class="property-map" id="propertyMap" aria-label="Properties map"></div>
                <p class="property-map-note" id="propertyMapNote" data-i18n="catalog.mapHint">Cliquez sur un marqueur pour voir le bien.</p>
            </div>

            <div class="empty" id="emptyState" hidden>
                <span class="empty-icon" aria-hidden="true"><i class="fa-solid fa-magnifying-glass"></i></span>
                <h3 data-i18n="empty.title">Aucun bien ne correspond à votre recherche</h3>
                <p data-i18n="empty.text">Essayez une autre commune, un quartier plus large ou un budget plus élevé.</p>
                <button type="button" class="btn btn-ghost" data-reset-filters data-i18n="empty.reset">Réinitialiser les filtres</button>
            </div>

            <!-- Données complètes des annonces (galerie, équipements, repères) pour la modale détails. -->
            <script type="application/json" id="propertyData"><?= json_encode($properties, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?></script>
        </div>
    </section>
</main>

<footer class="site-footer">
    <div class="container footer-inner">
        <span>© 2026 IMMO-WORLD · Abidjan, Côte d'Ivoire</span>
        <span class="footer-links">
            <a href="#catalogue" data-i18n="footer.listings">Annonces</a>
            <a href="#" data-footer="terms" data-i18n="footer.terms">Conditions</a>
            <a href="#" data-footer="privacy" data-i18n="footer.privacy">Confidentialité</a>
            <a href="#" data-footer="contact" data-i18n="footer.contact">Contact</a>
        </span>
    </div>
</footer>

<?php include __DIR__ . '/includes/footer.php'; ?>
