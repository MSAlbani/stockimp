import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import Button from "@mui/material/Button"
import DataTable from "../../components/DataTable"
import { useEffect, useState } from "react"

export default function Approvisionnement() {
    const [lesAppros, setLesAppros] = useState([])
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
        getAppro()
    }, [])
    const getAppro = () => {
        fetch('',
            {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
                // credentials: 
            }
        )
            .then(response => response.json())
            .then((data) => {
                setLesAppros(data)
            })
    }
    const switchBtn = () => {
        setEstOuvert(!estOuvert)
    }

    return (
        <>
            <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
                <Typography variant="h4" fontFamily="verdana" color="success">APPROVISIONNEMENT</Typography>
                <Button variant="contained" color="success" onClick={switchBtn} >{estOuvert ? "Quitter" : "APPROVISIONNER"}</Button>
            </Box>

            {/* La table qui va contenir les informations sur les approvisionnements */}

            <Box>
                <DataTable columns={columns} rows={lesAppros} getRowId={(row) => row.idApprovisionnement} />
            </Box>





        </>

    )
}