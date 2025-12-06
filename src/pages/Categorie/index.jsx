import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import Button from "@mui/material/Button"
import DataTable from "../../components/DataTable"
import { useEffect, useState } from "react"

export default function Fournisseur() {
    const [lesCategories, setLesCategories] = useState([])
    const [estOuvert, setEstOuvert] = useState(false)
    const columns = [
        { field: "id", headerName: "ID" },
        { field: "designation", headerName: "Désignation", editable: false },
        {
            field: "action", headerName: "Action", shortable: false,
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
            )
        }
    ]
    useEffect(() => {
        getCategories()
    }, [])
    const getCategories = () => {
        fetch('',
            {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
                // credentials: 
            }
        )
            .then(response => response.json())
            .then((data) => {
                setLesCategories(data)
            })
    }
    const switchBtn = () => {
        setEstOuvert(!estOuvert)
    }

    return (
        <>
            <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
                <Typography variant="h4" fontFamily="verdana" color="success">CATEGORIE</Typography>
                <Button variant="contained" color="success" onClick={switchBtn} >{estOuvert ? "Quitter" : "Ajouter Catégorie"}</Button>
            </Box>

            {/* La table qui va contenir les informations sur les catégories */}

            <Box>
                <DataTable columns={columns} rows={lesCategories} getRowId={(row) => row.idCategorie} />
            </Box>





        </>

    )
}