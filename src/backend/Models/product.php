<?php

require_once __DIR__ . '/Database.php';

class Produit
{
    private $db;

    public function __construct()
    {
        $this->db = (new Database())->getConnection();
    }

    public function getAll()
    {
        $stmt = $this->db->query("SELECT * FROM produit");
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function ajouterProduit()
    {

        $stmt = $this->db->prepare("INSERT INTO produit (nomProduit, prixUnitaire, stockActuel, seuilAlerte, dateAjout, idCategorie, datePeremption) VALUES (:nomProduit, :prixUnitaire, :stockActuel, :seuilAlerte, NOW(), :idCategorie, :datePeremption)");
        $stmt->bindValue(':nomProduit', $_POST['nomProduit']);
        $stmt->bindValue(':prixUnitaire', $_POST['prixUnitaire']);
        $stmt->bindValue(':stockActuel', $_POST['stockActuel']);
        $stmt->bindValue(':seuilAlerte', $_POST['seuilAlerte']);
        $stmt->bindValue(':idCategorie', $_POST['idCategorie']);
        $stmt->bindValue(':datePeremption', $_POST['datePeremption']);

        try {
            $result = $stmt->execute();
            if ($result) {
                echo json_encode("Produit inseré avec succès");
            }
        } catch (PDOException $e) {
            echo "Error: " . $e->getMessage();
        }
    }
}
