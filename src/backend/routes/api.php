<?php
// routes/api.php

// Permettre les requêtes CORS
header("Access-Control-Allow-Origin: *"); // Remplacer par l'URL de ton front-end si différent
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE"); // Méthodes autorisées
header("Access-Control-Allow-Headers: Content-Type, Authorization"); // En-têtes autorisés

require_once __DIR__ . "/../Models/product.php";
require_once __DIR__ . "/../Models/login.php";

$methode = $_SERVER['REQUEST_METHOD'];

if ($methode === 'GET' && isset($_GET['route'])) {
    if ($_GET['route'] == 'produit') {
        try {
            $product = new Produit();
            $produits = $product->getAll();
            echo json_encode($produits);
        } catch (PDOException $e) {
            echo json_encode(["error" => "Erreur de connexion à la base de données" . $e]);
        }
    }
};

if ($methode === 'POST') {
    if ($_GET['route'] === 'login') {
        $login = new Login();
        $login->ajouterUtilisateur();
    }
};
