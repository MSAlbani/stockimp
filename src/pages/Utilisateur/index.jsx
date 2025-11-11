import { Box, Typography, FormControl, MenuItem, TextField, Select } from "@mui/material";
import { useState } from "react";
import Grid from "@mui/material/Grid";
import Item from "@mui/material/Grid";
import Button from "@mui/material/Button";


export default function Utilisateur() {

    const [estOuvert, setEstOuvert] = useState(true);
    const [dataEnvoie, setDataEnvoi] = useState({
        nom: '',
        prenom: '',
        role: '',
        mdp: '',
        login: '',
        telephone: ''
    })
    // const dataAppend = ['nom', 'prenom', 'role', 'mdp', 'login', 'telephone']

    const ajouterUtilisateur = (e) => {
        e.preventDefault()
        console.log("Je suis cliqué !")

        fetch("http://localhost/stockimp/src/backend/routes/api.php?route=login&action=ajouterUtilisateur",
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dataEnvoie)
            }
        )
            .then(response => response.json())
            .then((data) => {
                alert(data.message)
            })

        console.log(dataEnvoie)

    }



    return (
        <>
            <Box>
                <Typography sx={{ color: "#1db954" }} variant="h4">Utilisateur</Typography>
            </Box>
            {estOuvert && (
                <Box sx={{ width: "100%" }}>
                    <FormControl fullWidth component="form" onSubmit={ajouterUtilisateur} id="ajouterUtilisateur">
                        <Grid container spacing={2} columns={12}>
                            <Grid size={4}>
                                <Item>
                                    <label htmlFor="nom">Nom</label>
                                    <TextField
                                        id="nom"
                                        name="nom"
                                        type="text"
                                        value={dataEnvoie.nom}
                                        onChange={e => setDataEnvoi({ ...dataEnvoie, nom: e.target.value })}
                                        fullWidth
                                        // autoComplete="off"
                                        required
                                    />

                                </Item>
                            </Grid>
                            <Grid size={4}>
                                <Item>
                                    <label htmlFor="prenom">Prénom</label>
                                    <TextField
                                        id="prenom"
                                        name="prenom"
                                        type="text"
                                        value={dataEnvoie.prenom}
                                        onChange={e => setDataEnvoi({ ...dataEnvoie, prenom: e.target.value })}
                                        fullWidth
                                        // autoComplete="off"
                                        required
                                    />
                                </Item>
                            </Grid>

                            <Grid size={4}>
                                <Item>
                                    <label htmlFor="telephone">Téléphone</label>
                                    <TextField
                                        id="telephone"
                                        name="telephone"
                                        type="phone"
                                        value={dataEnvoie.telephone}
                                        onChange={e => setDataEnvoi({ ...dataEnvoie, telephone: e.target.value })}
                                        fullWidth
                                        // autoComplete="off"
                                        required
                                    />
                                </Item>
                            </Grid>

                            <Grid size={4}>
                                <Item>
                                    <label htmlFor="login">Login</label>
                                    <TextField
                                        id="login"
                                        name="login"
                                        type="text"
                                        value={dataEnvoie.login}
                                        onChange={e => setDataEnvoi({ ...dataEnvoie, login: e.target.value })}
                                        fullWidth
                                        // autoComplete="off"
                                        required
                                    />

                                </Item>
                            </Grid>
                            <Grid size={4}>
                                <Item>
                                    <label htmlFor="role">Rôle utilisateur</label>
                                    <Select
                                        fullWidth
                                        displayEmpty
                                        value={dataEnvoie.role}
                                        onChange={e => setDataEnvoi({ ...dataEnvoie, role: e.target.value })}
                                        required
                                    >
                                        <MenuItem value="" disabled><em>Veuillez choisir un rôle</em></MenuItem>
                                        <MenuItem value="administrateur">Administrateur</MenuItem>
                                        <MenuItem value="magasinier">Magasinier</MenuItem>
                                        <MenuItem value="vendeur">Vendeur</MenuItem>
                                    </Select>
                                </Item>
                            </Grid>
                            <Grid size={4}>
                                <Item>
                                    <label htmlFor="password">Mot de passe</label>
                                    <TextField
                                        id="password"
                                        name="password"
                                        type="password"
                                        value={dataEnvoie.mdp}
                                        onChange={e => setDataEnvoi({ ...dataEnvoie, mdp: e.target.value })}
                                        fullWidth
                                        // autoComplete="off"
                                        required
                                    />
                                </Item>
                            </Grid>
                            <Grid sx={{ display: "flex", justifyContent: "flex-end" }} size={12}>
                                <Item>
                                    {/* <Button sx={{ margin: "10px", width: "200px", height: "50px", borderRadius: "3px" }} variant="contained" color="primary">Effacer</Button> */}
                                    {/* <Button sx={{ margin: "10px", width: "200px", height: "50px", borderRadius: "3px", backgroundColor: "#1db954" }} variant="contained" >Enregistrer</Button> */}

                                    <TextField sx={{ margin: "10px", width: "200px", borderRadius: "3px" }} type="reset" />
                                    <TextField sx={{ margin: "10px", width: "200px", borderRadius: "3px", backgroundColor: "#1db954" }} type="submit" />
                                </Item>
                            </Grid>
                        </Grid>
                    </FormControl>
                </Box>
            )}
        </>
    )
}