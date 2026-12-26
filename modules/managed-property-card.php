<?php
/**
 * Module : carte de gestion d'un bien (vue « Gestion »).
 * Attend un tableau $property (voir $managedProperties dans includes/data.php).
 *
 * Le libellé du statut et du type est posé en français puis remplacé par la
 * traduction via data-i18n ; le nombre d'unités et le loyer sont calculés côté
 * client (app.js) pour rester cohérents lors du changement de langue.
 */

require_once __DIR__ . '/../includes/data.php';

if (!function_exists('managed_type_icon')) {
    function managed_type_icon(string $type): string
    {
        $map = [
            'villa'      => 'house-chimney',
            'duplex'     => 'house',
            'building'   => 'building',
            'commercial' => 'store',
        ];
        return $map[$type] ?? 'building';
    }
}

if (!function_exists('managed_type_label')) {
    function managed_type_label(string $type): string
    {
        $map = [
            'villa'      => 'Villa',
            'duplex'     => 'Duplex',
            'building'   => 'Immeuble',
            'commercial' => 'Commercial',
        ];
        return $map[$type] ?? $type;
    }
}

if (!function_exists('managed_status_class')) {
    function managed_status_class(string $status): string
    {
        if ($status === 'occupied') { return 'badge-slate'; }
        if ($status === 'sale') { return 'badge-orange'; }
        return 'badge-green';
    }
}

if (!function_exists('managed_status_label')) {
    function managed_status_label(string $status): string
    {
        $map = [
            'rent'     => 'À Louer',
            'sale'     => 'En Vente',
            'occupied' => 'Complet',
        ];
        return $map[$status] ?? $status;
    }
}

if (!function_exists('managed_min_rent')) {
    /** Loyer mensuel le plus bas parmi les unités (0 si aucune unité). */
    function managed_min_rent(array $property): int
    {
        $min = null;
        foreach (($property['units'] ?? []) as $unit) {
            $rent = (int) ($unit['rent'] ?? 0);
            if ($min === null || $rent < $min) { $min = $rent; }
        }
        return $min ?? 0;
    }
}

if (!function_exists('render_managed_property_card')) {
    function render_managed_property_card(array $property): void
    {
        $units    = count($property['units'] ?? []);
        $status   = (string) ($property['status'] ?? 'rent');
        $type     = (string) ($property['type'] ?? 'building');
        $icon     = managed_type_icon($type);
        $minRent  = managed_min_rent($property);
        $commune  = (string) ($property['commune'] ?? '');
        $quartier = (string) ($property['quartier'] ?? '');
        ?>
        <article class="manage-card" data-prop-id="<?= e($property['id']) ?>">
            <div class="manage-media <?= e($property['photo'] ?? '') ?>">
                <span class="manage-fallback" aria-hidden="true"><i class="fa-solid fa-<?= e($icon) ?>"></i></span>
                <?php if (!empty($property['image'])): ?>
                    <img src="<?= e($property['image']) ?>" alt="<?= e($property['name']) ?>"
                         loading="lazy" decoding="async" onerror="this.style.display='none'">
                <?php endif; ?>
                <span class="badge <?= managed_status_class($status) ?>" data-i18n="status.<?= e($status) ?>">
                    <?= e(managed_status_label($status)) ?>
                </span>
            </div>

            <div class="manage-body">
                <h3 class="manage-title"><?= e($property['name']) ?></h3>
                <p class="manage-loc">
                    <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
                    <?= e($commune) ?> · <?= e($quartier) ?>
                </p>

                <div class="manage-tags">
                    <span class="manage-tag">
                        <i class="fa-solid fa-<?= e($icon) ?>" aria-hidden="true"></i>
                        <span data-i18n="type.<?= e($type) ?>"><?= e(managed_type_label($type)) ?></span>
                    </span>
                    <span class="manage-tag">
                        <i class="fa-solid fa-door-open" aria-hidden="true"></i>
                        <span class="manage-units-count" data-count="<?= (int) $units ?>"></span>
                    </span>
                </div>

                <p class="manage-rent" data-rent="<?= (int) $minRent ?>"></p>

                <button type="button" class="btn btn-orange btn-block manage-cta"
                        data-manage-units="<?= e($property['id']) ?>">
                    <i class="fa-solid fa-list-check" aria-hidden="true"></i>
                    <span data-i18n="manage.manageUnits">Gérer les unités</span>
                </button>
            </div>
        </article>
        <?php
    }
}
