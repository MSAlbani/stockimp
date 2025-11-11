CREATE TABLE categorie (
    idCategorie int AUTO_INCREMENT PRIMARY KEY,
    libelleCategorie varchar(200) NOT NULL
);

CREATE TABLE fournisseur (
    idFournisseur int AUTO_INCREMENT PRIMARY KEY,
    libelleFrs varchar(200) NOT NULL,
    adresseFrs varchar(150),
    contactFrs varchar(25)
);

CREATE TABLE produit (
    idProduit int AUTO_INCREMENT PRIMARY KEY,
    nomProduit varchar(200) NOT NULL,
    prixUnitaire decimal NOT NULL,
    stockActuel int NOT NULL,
    seuilAlerte int default 0,
    dateAjout datetime default CURRENT_TIMESTAMP,
    datePeremption date,
    idCategorie int,
    CONSTRAINT fkidcat FOREIGN KEY (idCategorie) REFERENCES categorie(idCategorie)
);

CREATE TABLE utilisateur (
    idUtilisateur int AUTO_INCREMENT PRIMARY KEY,
    nomUtilisateur varchar(200) NOT NULL,
    motDePasse varchar(255) NOT NULL,
    roleUtilisateur ENUM('admin', 'vendeur', 'caissier', 'stagiaire'),
    actif boolean default true,
    dateCreation datetime default CURRENT_TIMESTAMP
);

CREATE TABLE entree (
    idEntree int AUTO_INCREMENT PRIMARY KEY,
    quantite int NOT NULL,
    dateEntree datetime default CURRENT_TIMESTAMP,
    idFournisseur int,
    idUtilisateur int,
    idProduit int,

    CONSTRAINT fkidfrs FOREIGN KEY (idFournisseur) REFERENCES fournisseur(idFournisseur),
    CONSTRAINT fkidprd FOREIGN KEY (idProduit) REFERENCES produit(idProduit),
    CONSTRAINT fkentiduser FOREIGN KEY (idUtilisateur) REFERENCES utilisateur(idUtilisateur)
);

CREATE TABLE sortie (
    idSortie int AUTO_INCREMENT PRIMARY KEY,
    quantite int NOT NULL,
    dateSortie datetime default CURRENT_TIMESTAMP,
    idUtilisateur int,
    idProduit int,

    CONSTRAINT fkidprd FOREIGN KEY (idProduit) REFERENCES produit(idProduit),
    CONSTRAINT fksoriduser FOREIGN KEY (idUtilisateur) REFERENCES utilisateur(idUtilisateur)
);

CREATE TABLE vente (
    idVente int AUTO_INCREMENT PRIMARY KEY,
    dateVente datetime default CURRENT_TIMESTAMP,
    montantTotal decimal NOT NULL
);

CREATE TABLE venteproduit (
    idVenteProduit int AUTO_INCREMENT PRIMARY KEY,
    quantite int NOT NULL,
    prixUnitaire decimal NOT NULL,
    idProduit int,
    idVente int,

    FOREIGN KEY (idProduit) REFERENCES produit(idProduit),
    FOREIGN KEY (idVente) REFERENCES vente(idVente)
);