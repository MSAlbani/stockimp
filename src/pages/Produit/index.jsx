import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import DataTable from "../../components/DataTable";
import { useEffect, useState } from "react";
import Grid from "@mui/material/Grid";
import Item from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import { FormControl, MenuItem } from "@mui/material";
import { AddCircleOutline, AlignVerticalCenter } from "@mui/icons-material";
import Select from "@mui/material/Select"

const columns = [
  { field: "idProduit", headerName: "ID", width: 80 },
  {
    field: "nomProduit",
    headerName: "Désignation",
    width: 250,
    editable: false,
  },
  {
    field: "prixUnitaire",
    headerName: "Prix unitaire",
    width: 150,
    editable: false,
  },
  {
    field: "stockActuel",
    headerName: "Stock",
    width: 120,
    editable: false,
  },
  {
    field: "seuilAlerte",
    headerName: "Seuil Alerte",
    description: "This column has a value getter and is not sortable.",
    sortable: false,
    width: 120,
  },
  {
    field: "dateAjout",
    headerName: "Date Ajout",
    type: "Date",
    width: 180,
    editable: false,
  },
  {
    field: "actions",
    headerName: "Actions",
    width: 250,
    sortable: false,
    AlignVerticalCenter,
    renderCell: (params) => (
      <Box sx={{ display: "flex", gap: 1 }}>
        <Button
          variant="contained"
          color="primary"
          size="small"
        // onClick={() => handleEdit(params.row)}
        >
          Modifier
        </Button>

        <Button
          variant="contained"
          color="success"
          size="small"
        // onClick={() => handleView(params.row)}
        >
          Afficher +
        </Button>
      </Box>
    ),
  }
];

export default function Produits() {
  const [lesProduits, setLesProduits] = useState([]);
  const [estOuvert, setEstOuvert] = useState(false);
  const [dataEnvoie, setDataEnvoie] = useState({
    nomProduit: '',
    fournisseur: '',
    prixVente: '',
    seuilAlerte: '',
    categorie: '',
    forme: '',
    datePeremption: ''
  })

  useEffect(() => {
    fetchProduit();
  }, []);

  const fetchProduit = () => {
    fetch(
      "http://localhost/stockimp/src/backend/routes/api.php?route=produit",
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    )
      .then((response) => response.json())
      .then((data) => {
        setLesProduits(data);
        console.log(data);
      })
      .catch((error) => console.error("Erreur dans le fetch:", error));
  };
  const ajouterProduit = (e) => {
    e.preventDefault();

  }
  const btnOuvreForm = () => {
    setEstOuvert(!estOuvert)
  }

  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
        <Typography variant="h4" fontFamily="verdana" color="success">Produits</Typography>
        <Button variant="contained" color="success" onClick={btnOuvreForm}>
          {estOuvert ? "Quitter" : <> <AddCircleOutline sx={{ marginRight: "5px" }} /> Ajouter produit</>}
        </Button>
      </Box>

      <Box>
        {
          estOuvert && (
            <Box sx={{ width: "100%" }}>
              <Typography sx={{ backgroundColor: "#1db954", color: "white", height: "50px", padding: "20px" }} variant="h5" mb={3}>Ajouter un produit</Typography>
              <FormControl onSubmit={ajouterProduit} id="ajouterProduit">
                <Grid container spacing={2} columns={12}>
                  <Grid size={6}>
                    <Item>
                      <label htmlFor="nomProduit">Désignation du produit</label>
                      <TextField
                        name="nomProduit"
                        id="nomProduit"
                        fullWidth
                        required
                      />
                    </Item>
                  </Grid>
                  <Grid size={6}>
                    <Item>
                      <label htmlFor="fournisseur">Fournisseur</label>
                      <Select
                        name="fournisseur"
                        id="fournisseur"
                        value={dataEnvoie.fournisseur}
                        onChange={e => setDataEnvoie({ ...dataEnvoie, fournisseur: e.target.value })}
                        displayEmpty
                        fullWidth
                        required
                      >
                        {/* <InputLabel id="fournisseur">Fournisseur</InputLabel> */}
                        <MenuItem value="" disabled><em>Fournisseur</em></MenuItem>
                        <MenuItem value="1">Fournisseur 1</MenuItem>
                        <MenuItem value="2">Fournisseur 2</MenuItem>
                        <MenuItem value="3">Fournisseur 3</MenuItem>
                      </Select>
                    </Item>
                  </Grid>
                  <Grid size={4}>
                    <Item>
                      <label htmlFor="prixVente">Prix de vente</label>
                      <TextField
                        name="prixVente"
                        id="prixVente"
                        fullWidth
                        required
                      />
                    </Item>
                  </Grid>
                  <Grid size={4}>
                    <Item>
                      <label htmlFor="seuilAlerte">Seuil d'alerte</label>
                      <TextField
                        name="seuilAlerte"
                        id="seuilAlerte"
                        type="number"
                        fullWidth
                      />
                    </Item>
                  </Grid>
                  <Grid size={4}>
                    <Item>
                      <label htmlFor="categorie">Catégorie</label>
                      <TextField
                        name="categorie"
                        id="categorie"
                        fullWidth
                        required
                      />
                    </Item>
                  </Grid>
                  <Grid size={4}>
                    <Item>
                      <label htmlFor="forme">Forme</label>
                      <TextField
                        name="forme"
                        id="forme"
                        fullWidth
                        required
                      />
                    </Item>
                  </Grid>
                  <Grid size={4}>
                    <Item>
                      <label htmlFor="peremption">Date de peremption</label>
                      <TextField
                        name="peremption"
                        id="peremption"
                        type="date"
                        fullWidth
                        required
                      />
                    </Item>
                  </Grid>
                  <Grid size={4}>
                    <Item>
                      <label htmlFor="creation">Date de création</label>
                      <TextField
                        name="creation"
                        id="creation"
                        type="date"
                        fullWidth
                        required
                      />
                    </Item>
                  </Grid>
                  <Grid size={12} mb={3} sx={{ display: "flex", justifyContent: "flex-end" }}>
                    <Item>
                      <Button sx={{ margin: "10px", width: "200px", height: "50px", borderRadius: "3px" }} variant="contained" color="primary">Effacer</Button>
                      <Button sx={{ margin: "10px", width: "200px", height: "50px", borderRadius: "3px", backgroundColor: "#1db954" }} variant="contained" >Enregistrer</Button>
                    </Item>
                  </Grid>
                </Grid>
              </FormControl>
            </Box>
          )
        }
      </Box>
      {/* ***************le tableau contenant les produits ******************************* */}

      <Box>
        <DataTable
          columns={columns}
          rows={lesProduits}
          getRowId={(row) => row.idProduit}
        />
      </Box>
    </>
  );
}
