<?php
$pageTitle = $pageTitle ?? "IMMO-WORLD — Immobilier en Côte d'Ivoire";
?>
<!DOCTYPE html>
<html lang="fr" data-theme="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <meta name="description" content="IMMO-WORLD — trouvez, publiez et louez des biens immobiliers vérifiés en Côte d'Ivoire. Villas, appartements et bureaux à Abidjan et partout au pays.">
    <meta name="theme-color" content="#0F172A">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <meta name="apple-mobile-web-app-title" content="IMMO-WORLD">
    <link rel="manifest" href="manifest.json">
    <link rel="apple-touch-icon" href="assets/icons/apple-touch-icon.png">
    <title><?= e($pageTitle) ?></title>
    <link rel="icon" type="image/svg+xml" href="assets/icons/icon.svg">
    <link rel="preconnect" href="https://images.pexels.com" crossorigin>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">
    <!-- Leaflet (no API key, OpenStreetMap tiles) for catalog map view -->
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="">
    <link rel="stylesheet" href="assets/css/style.css">
    <script>
        // Applique le thème et la langue sauvegardés avant le premier rendu.
        try {
            var savedTheme = localStorage.getItem('immo-theme');
            if (savedTheme === 'light' || savedTheme === 'dark') {
                document.documentElement.dataset.theme = savedTheme;
            }
            var savedLang = (localStorage.getItem('immo-lang') || 'fr').toLowerCase();
            if (savedLang !== 'en') { savedLang = 'fr'; }
            document.documentElement.lang = savedLang;
            document.documentElement.dir = 'ltr';
        } catch (e) { /* stockage indisponible */ }
    </script>
</head>
<body>
<header class="site-header">
    <div class="container header-inner">
        <a class="brand" href="index.php" aria-label="IMMO-WORLD — Accueil">
            <span class="brand-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor" role="presentation">
                    <path d="M12 2.6 2.4 10.2a1 1 0 0 0 1.25 1.56L5 10.65V21a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-10.35l1.35 1.11a1 1 0 1 0 1.25-1.56Z"/>
                </svg>
            </span>
            <span class="brand-text">
                <span class="brand-name">IMMO<span class="accent">-</span>WORLD</span>
                <small class="brand-tagline" data-i18n="brand.tagline">Immobilier · Côte d'Ivoire</small>
            </span>
        </a>

        <div class="header-actions">
            <button type="button" class="btn btn-orange btn-mini" data-open-view="inscription" data-role="bien"
                    aria-label="Ajouter un bien" title="Ajouter un bien">
                <i class="fa-solid fa-plus" aria-hidden="true"></i>
                <span data-i18n="nav.addProperty">Bien</span>
            </button>
            <button type="button" class="btn btn-green btn-mini" data-open-tenant
                    aria-label="Ajouter un locataire" title="Ajouter un locataire">
                <i class="fa-solid fa-plus" aria-hidden="true"></i>
                <span data-i18n="nav.addTenant">Locataire</span>
            </button>
        </div>

        <label class="lang-select" title="Changer de langue">
            <i class="globe fa-solid fa-globe" aria-hidden="true"></i>
            <select id="langSelect" aria-label="Langue de l'interface" onchange="changeLanguage(this.value)">
                <option value="fr" selected>FR</option>
                <option value="en">EN</option>
            </select>
        </label>

        <button type="button" class="icon-btn" id="themeToggle" aria-label="Changer de thème" title="Changer de thème">
            <i class="fa-solid fa-moon" aria-hidden="true"></i>
        </button>
    </div>
</header>
