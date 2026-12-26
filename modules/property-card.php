<?php
/**
 * Module : carte d'annonce immobilière.
 * Attend un tableau $property (voir includes/data.php).
 */

require_once __DIR__ . '/../includes/data.php';

if (!function_exists('render_property_card')) {
    function render_property_card(array $property): void
    {
        $isRent     = $property['type'] === 'location';
        $badgeClass = $isRent ? 'badge-green' : 'badge-orange';
        $badgeKey   = $isRent ? 'card.rent' : 'card.sale';
        $price      = fcfa((int) $property['price']);
        $priceLabel = $price . ($isRent ? ' / mois' : '');
        $phone      = preg_replace('/\s+/', '', (string) $property['phone']);
        $isFirst    = (int) $property['id'] === 1;
        $titleKey   = 'property.' . (int) $property['id'] . '.title';
        $descKey    = 'property.' . (int) $property['id'] . '.desc';
        $lat        = isset($property['lat']) ? (float) $property['lat'] : 0.0;
        $lng        = isset($property['lng']) ? (float) $property['lng'] : 0.0;
        ?>
        <article class="property-card"
                 data-id="<?= (int) $property['id'] ?>"
                 data-type="<?= e($property['type']) ?>"
                 data-pays="<?= e($property['pays']) ?>"
                 data-ville="<?= e($property['ville']) ?>"
                 data-commune="<?= e($property['commune']) ?>"
                 data-quartier="<?= e($property['quartier']) ?>"
                 data-price="<?= (int) $property['price'] ?>"
                 data-title="<?= e($property['title']) ?>"
                 data-agent="<?= e($property['agent']) ?>"
                 data-phone="<?= e($property['phone']) ?>"
                 data-lot="<?= e($property['lot']) ?>"
                 data-ilot="<?= e($property['ilot']) ?>"
                 data-image="<?= e($property['image']) ?>"
                 data-price-label="<?= e($priceLabel) ?>"
                 data-lat="<?= e((string) $lat) ?>"
                 data-lng="<?= e((string) $lng) ?>">

            <div class="card-media <?= e($property['photo']) ?> is-clickable"
                 data-action="details" role="button" tabindex="0"
                 aria-label="Voir les détails — <?= e($property['title']) ?>">
                <span class="media-fallback" aria-hidden="true">
                    <i class="fa-solid fa-house"></i>
                </span>
                <img src="<?= e($property['image']) ?>"
                     alt="<?= e($property['image_alt']) ?>"
                     width="1200" height="750"
                     loading="<?= $isFirst ? 'eager' : 'lazy' ?>"
                     fetchpriority="<?= $isFirst ? 'high' : 'auto' ?>"
                     decoding="async"
                     onerror="this.style.display='none'">
                <span class="badge <?= $badgeClass ?>" data-i18n="<?= $badgeKey ?>"><?= $isRent ? 'À Louer' : 'En Vente' ?></span>
                <div class="price-pill">
                    <?= e($price) ?><?php if ($isRent): ?><small>/mois</small><?php endif; ?>
                </div>
            </div>

            <div class="card-body">
                <div class="card-title-row">
                    <h3 class="card-title is-clickable" data-action="details" role="button" tabindex="0"
                        data-i18n="<?= e($titleKey) ?>"><?= e($property['title']) ?></h3>
                    <?php if (!empty($property['verified'])): ?>
                        <span class="verified" title="Annonce vérifiée" aria-label="Annonce vérifiée">
                            <i class="fa-solid fa-check" aria-hidden="true"></i>
                        </span>
                    <?php endif; ?>
                </div>

                <p class="card-desc" data-i18n="<?= e($descKey) ?>"><?= e($property['description'] ?? '') ?></p>

                <p class="card-loc">
                    <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
                    <?= e($property['quartier']) ?>, <?= e($property['commune']) ?> · <?= e($property['ville']) ?>
                </p>

                <div class="card-specs">
                    <?php foreach ($property['specs'] as $spec): ?>
                        <span>
                            <i class="fa-solid fa-<?= e($spec['icon']) ?>" aria-hidden="true"></i>
                            <?= e($spec['label']) ?>
                        </span>
                    <?php endforeach; ?>
                </div>

                <div class="lot-row">
                    <span><span data-i18n="card.lot">Lot</span> <strong><?= e($property['lot']) ?></strong></span>
                    <span aria-hidden="true">·</span>
                    <span><span data-i18n="card.ilot">Îlot</span> <strong><?= e($property['ilot']) ?></strong></span>
                    <span class="lot-country">
                        <i class="fa-solid fa-earth-africa" aria-hidden="true"></i>
                        <?= e($property['pays']) ?>
                    </span>
                </div>

                <div class="card-actions" role="group" aria-label="Actions pour <?= e($property['title']) ?>">
                    <button type="button" class="action" data-action="like" aria-pressed="false">
                        <i class="action-icon fa-solid fa-heart" aria-hidden="true"></i>
                        <span class="action-label" data-i18n="card.like">J'aime</span>
                        <span class="like-count"><?= (int) $property['likes'] ?></span>
                    </button>

                    <button type="button" class="action" data-action="comment">
                        <i class="action-icon fa-solid fa-comment-dots" aria-hidden="true"></i>
                        <span class="action-label" data-i18n="card.comment">Commenter</span>
                    </button>

                    <button type="button" class="action" data-action="files">
                        <i class="action-icon fa-solid fa-folder-open" aria-hidden="true"></i>
                        <span class="action-label" data-i18n="card.files">Fichier</span>
                    </button>

                    <a class="action" href="tel:<?= e($phone) ?>" data-action="call">
                        <i class="action-icon fa-solid fa-phone" aria-hidden="true"></i>
                        <span class="action-label" data-i18n="card.call">Appeler</span>
                    </a>
                </div>

                <button type="button" class="card-details-btn" data-action="details">
                    <i class="fa-solid fa-circle-info" aria-hidden="true"></i>
                    <span data-i18n="card.details">Voir détails</span>
                </button>
            </div>
        </article>
        <?php
    }
}
