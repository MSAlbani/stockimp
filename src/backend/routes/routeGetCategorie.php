<?php
header("Access-Control-Allow-Origin: *"); // Remplacer par l'URL de ton front-end si différent
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE"); // Méthodes autorisées
header("Access-Control-Allow-Headers: Content-Type, Authorization"); // En-têtes autorisés

include_once __DIR__ . "/../app/Models/categorie.php";

if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    echo json_encode((new Categorie())->getCategorie());
}
