<?php
/**
 * includes/db.php — Connexion PDO sécurisée (WampServer).
 *
 * Fournit $pdo aux pages qui incluent ce fichier.
 * Les erreurs détaillées sont journalisées, jamais affichées au visiteur.
 */

$host     = 'localhost';
$dbname   = 'estate_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$dbname;charset=utf8mb4",
        $username,
        $password,
        [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ]
    );
} catch (PDOException $e) {
    error_log('IMMO-WORLD — Connexion MySQL impossible : ' . $e->getMessage());
    http_response_code(500);
    die('Erreur de connexion à la base de données.');
}
