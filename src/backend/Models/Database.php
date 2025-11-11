<?php
// app/Models/Database.php

class Database
{
    private $pdo;

    public function __construct()
    {
        try {
            // j'inclus la configuration

            $config = include(__DIR__ . '/../config/config.php');

            // connexion à la base de données via PDO

            $this->pdo = new PDO(
                "mysql:host={$config['db']['host']};dbname={$config['db']['dbname']}",
                $config['db']['user'],
                $config['db']['password']
            );

            // Définir le mode d'erreur de PDO pour gérer les exceptions
            $this->pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        } catch (PDOException $e) {
            // En cas d'erreur, loguer l'erreur et retourner une réponse d'erreur HTTP
            error_log("Erreur de connexion : " . $e->getMessage()); // Enregistrer l'erreur dans les logs

            // Retourner un code de statut HTTP 500 (Erreur interne du serveur) et le message d'erreur
            header('Content-Type: application/json');
            http_response_code(500); // Code d'erreur pour serveur interne
            echo json_encode(["error" => "Impossible de se connecter à la base de données."]);
            exit(); // Arrêter l'exécution après l'envoi de la réponse
        }
    }
    //  Obtenir la connexion PDO
    public function getConnection()
    {
        return $this->pdo;
    }
}
