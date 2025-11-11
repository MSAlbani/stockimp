<?php
require_once __DIR__ . '/Database.php';

class Categorie
{
    private $db;
    public function __construct()
    {
        $this->db = (new Database())->getConnection();
    }
    public function getCategorie()
    {
        $sql = "SELECT * FROM categorie";
        $result = $this->db->query($sql);
        return $result->fetchAll(PDO::FETCH_ASSOC);
    }
}
