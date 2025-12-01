import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import DataTable from "../../components/DataTable";
import { useEffect, useState } from "react";
import Grid from "@mui/material/Grid";
import Item from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import FormControl from "@mui/material/FormControl";
import MenuItem from "@mui/material/MenuItem";
import { AddCircleOutline, AlignVerticalCenter } from "@mui/icons-material";
import Select from "@mui/material/Select"



export default function Produits() {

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
            onClick={() => handleEdit(params.row)}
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
  const handleEdit = (rowData) => {
    console.log(rowData)

  }
  const btnOuvreForm = () => {
    setEstOuvert(!estOuvert)
  }

  const ajouterProduit = (e) => {
    e.preventDefault()
    // fetch("http://localhost/stockimp/src/backend/?action=ajouterProduit&", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(dataEnvoie)
    // })
    //   .then(response => response.json())
    //   .then((data) => {
    //     alert(data.message)
    //   })
    console.log(dataEnvoie)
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
              <Typography sx={{ backgroundColor: "#1db954", color: "white", padding: "20px" }} variant="h5" mb={3}>Ajouter un produit</Typography>
              <FormControl onSubmit={ajouterProduit} id="ajouterProduit">
                <Grid container spacing={2} columns={12}>
                  <Grid size={6}>
                    <Item>
                      <label htmlFor="nomProduit">Désignation du produit</label>
                      <TextField
                        name="nomProduit"
                        id="nomProduit"
                        value={dataEnvoie.nomProduit}
                        onChange={e => setDataEnvoie({ ...dataEnvoie, nomProduit: e.target.value })}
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
                        value={dataEnvoie.prixVente}
                        onChange={e => setDataEnvoie({ ...dataEnvoie, prixVente: e.target.value })}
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
                        value={dataEnvoie.seuilAlerte}
                        onChange={e => setDataEnvoie({ ...dataEnvoie, seuilAlerte: e.target.value })}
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
                        value={dataEnvoie.categorie}
                        onChange={e => setDataEnvoie({ ...dataEnvoie, categorie: e.target.value })}
                        fullWidth
                        required
                      />
                    </Item>
                  </Grid>
                  <Grid size={6}>
                    <Item>
                      <label htmlFor="forme">Forme</label>
                      <TextField
                        name="forme"
                        id="forme"
                        value={dataEnvoie.forme}
                        onChange={e => setDataEnvoie({ ...dataEnvoie, forme: e.target.value })}
                        fullWidth
                        required
                      />
                    </Item>
                  </Grid>
                  <Grid size={6}>
                    <Item>
                      <label htmlFor="peremption">Date de peremption</label>
                      <TextField
                        name="peremption"
                        id="peremption"
                        type="date"
                        value={dataEnvoie.datePeremption}
                        onChange={e => setDataEnvoie({ ...dataEnvoie, datePeremption: e.target.value })}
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
