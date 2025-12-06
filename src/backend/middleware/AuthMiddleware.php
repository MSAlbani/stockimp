<?php
require_once __DIR__ . '/../php-jwt-main/src/JWT.php';
require_once __DIR__ . '/../php-jwt-main/src/Key.php';

use \Firebase\JWT\JWT;
use \Firebase\JWT\Key;

class AuthMiddleware
{
    private $secret = "ma_cle_secrete_pour_jwt_de_ce_projet_stock_imp"; // Clé secrète pour signer les jétons JWT  
    public static function verifyToken()
    {

        $headers = apache_request_headers();
        if (!isset($headers['Authorization'])) {
            self::response("Token manquant");
        }
        $token = str_replace('Bearer ', '', $headers['Authorization']);

        try {
            return JWT::decode($token, new Key(self::$secret, 'HS256'));
        } catch (Exception $e) {
            self::response("Token invalide ou expiré: " . $e->getMessage());
        }
    }
    private static function response($message)
    {
        http_response_code(401);
        echo json_encode(["message" => $message]);
        exit;
    }
}
