<?php
require_once __DIR__ . '/Database.php';
// Inclure les fichiers de la bibliothèque JWT
require_once __DIR__ . '/../php-jwt-main/src/JWT.php';
require_once __DIR__ . '/../php-jwt-main/src/Key.php';
// Utilisation des espaces de noms de la bibliothèque JWT
use \Firebase\JWT\JWT;
use \Firebase\JWT\Key;

class Login
{
    private $db;
    private $secret = "ma_cle_secrete_pour_jwt_de_ce_projet_stock_imp"; // Clé secrète pour signer les jétons JWT
    public function __construct()
    {
        $this->db = (new Database())->getConnection();
    }


    public function utilisateur()
    {
        // Là selon l'action demandée on execute ce qui est demandé soit: ajouter un utilisateur, Se connecter,
        // modifier les informations d'un utilisateur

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
        } elseif ($_GET['action'] === 'seConnecter') {
            // C'est ici qu'on vérifie les informations d'un utilisateur qui souhaite se connecter et la génération d'un 
            // jéton JWT de connexion pour la vérification de l'authenticité de l'utilisateur avec l'execution de toute rêquete
            try {
                $data = json_decode(file_get_contents("php://input"), true);
                $user = $data['user'] ?? null;
                $password = $data['password'] ?? null;
                // Vérification des informations de connexion
                if (empty($user) || empty($password)) {
                    echo json_encode(["message" => "Veuillez remplir tout les champs de saisi"]);
                    exit;
                }

                $sql = "SELECT motDePasse, concat(nom,' ',prenom) as nomPrenom, roleUtilisateur FROM utilisateur WHERE nomUtilisateur = :nomUtilisateur";
                $stmt = $this->db->prepare($sql);
                $stmt->bindValue(":nomUtilisateur", $user);
                $stmt->execute();
                $result = $stmt->fetch(PDO::FETCH_ASSOC);

                if (!$result) {
                    echo json_encode(["message" => "Utilisateur non trouvé"]);
                    exit;
                }

                $mdpChiffre = $result['motDePasse'];

                if (!password_verify($password, $mdpChiffre)) {
                    echo json_encode(["message" => "Mot de passe incorrect"]);
                    exit;
                }
                // Génération du jéton JWT
                // À implémenter: Utilisation d'une bibliothèque JWT pour générer un jéton sécurisé

                $payload = [
                    "user" => $user,
                    "role" => $result['roleUtilisateur'],
                    "nomPremon" => $result['nomPrenom'],
                    "iat" => time(),
                    "exp" => time() + (60 * 60 * 12), // Durée du jeton 12h 
                ];

                $jwt = JWT::encode($payload, $this->secret, 'HS256');

                echo json_encode([
                    "message" => "Connexion réussie",
                    "token" => $jwt,
                    "nomPrenom" => $result['nomPrenom'],
                    "roleUtilisateur" => $result['roleUtilisateur'],

                ]);
            } catch (PDOException $e) {
                echo json_encode(["message" => $e]);
            }
        }
    }
}
