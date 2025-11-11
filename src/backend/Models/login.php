<?php
require_once __DIR__ . '/Database.php';

class Login
{
    private $db;
    public function __construct()
    {
        $this->db = (new Database())->getConnection();
    }

    public function verifier($user, $password)
    {
        $sql = "SELECT motDePasse FROM utilisateur WHERE nomUtilisateur = :nomUtilisateur";
        $stmt = $this->db->prepare($sql);
        $stmt->bindValue(":nomUtilisateur", $user);
        $stmt->execute();
        $mdpChiffre = $stmt->fetchAll(PDO::FETCH_ASSOC);
        if (password_verify($password, $mdpChiffre['motDePasse'])) {
        }
    }
    public function ajouterUtilisateur()
    {
        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            if ($_GET['action'] === "ajouterUtilisateur") {
                $donnee = json_decode(file_get_contents('php://input'), true);

                $requeteAjouter = "INSERT INTO utilisateur (nomUtilisateur, motDePasse, roleUtilisateur, nom, prenom, telephone)
                 VALUES (:nomUtilisateur, :motDePasse, :roleUtilisateur, :nom, :prenom, :telephone)";

                if (!empty($donnee)) {
                    try {
                        $stmt = $this->db->prepare($requeteAjouter);
                        $stmt->bindValue(':nomUtilisateur', $donnee['login']);
                        $stmt->bindValue(':motDePasse', password_hash($donnee['mdp'], PASSWORD_DEFAULT));
                        $stmt->bindValue(':roleUtilisateur', $donnee['role']);
                        $stmt->bindValue(':nom', $donnee['nom']);
                        $stmt->bindValue(':prenom', $donnee['prenom']);
                        $stmt->bindValue(':telephone', $donnee['telephone']);

                        if ($stmt->execute()) {
                            echo json_encode(["message" => "valider"]);
                        }
                    } catch (PDOException $e) {
                        echo json_encode(["message" => $e]);
                    }
                } else {
                    echo json_encode(["message" => "Veuillez remplir tout les champs de saisi"]);
                }
            }
        }
    }
}
