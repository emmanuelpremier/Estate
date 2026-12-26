<?php
require __DIR__ . '/../modules/view-panels.php';
?>

<!-- ================= BARRE D'ONGLETS FIXE ================= -->
<nav class="tabbar" aria-label="Navigation principale">
    <div class="tabbar-inner">
        <button type="button" class="tab" data-view="inscription">
            <i class="tab-icon fa-solid fa-user-plus" aria-hidden="true"></i>
            <span class="tab-label" data-i18n="tab.inscription">Inscription</span>
        </button>
        <button type="button" class="tab" data-view="boutique">
            <i class="tab-icon fa-solid fa-bag-shopping" aria-hidden="true"></i>
            <span class="tab-label" data-i18n="tab.boutique">Boutique</span>
        </button>
        <button type="button" class="tab" data-view="paiement">
            <i class="tab-icon fa-solid fa-credit-card" aria-hidden="true"></i>
            <span class="tab-label" data-i18n="tab.paiement">Paiement</span>
        </button>
        <button type="button" class="tab" data-view="gestion">
            <i class="tab-icon fa-solid fa-building-user" aria-hidden="true"></i>
            <span class="tab-label" data-i18n="tab.gestion">Gestion</span>
        </button>
        <button type="button" class="tab" data-view="messagerie">
            <i class="tab-icon fa-solid fa-comment-dots" aria-hidden="true"></i>
            <span class="tab-label" data-i18n="tab.messagerie">Messagerie</span>
        </button>
    </div>
</nav>

<!-- ================= MODALE GÉNÉRIQUE ================= -->
<div class="modal" id="modal" hidden>
    <div class="modal-backdrop" data-close-modal></div>
    <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <header class="modal-head">
            <div>
                <h2 id="modalTitle">Titre</h2>
                <p id="modalSub" hidden></p>
            </div>
            <button type="button" class="sheet-close" data-close-modal aria-label="Fermer">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
        </header>
        <div id="modalBody"></div>
    </div>
</div>

<!-- ================= TOAST ================= -->
<div class="toast" id="toast" role="status" aria-live="polite"></div>

<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
<script src="assets/js/app.js" defer></script>
</body>
</html>
