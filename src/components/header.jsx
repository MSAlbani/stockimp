import * as React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import IconButton from "@mui/material/IconButton";
import Toolbar from "@mui/material/Toolbar";
import AppBar from "@mui/material/AppBar";
import Dashboard from "@mui/icons-material/Dashboard";
import InventoryIcon from "@mui/icons-material/Inventory";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import CategoryIcon from "@mui/icons-material/Category";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import Button from "@mui/material/Button";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import {
  Menu,
  ChevronLeft,
  Inbox,
  Mail,
} from "@mui/icons-material";

const drawerWidth = 240;

export default function Header() {
  const lesLiens = [
    { titre: "Dashboard", path: "/Accueil", icone: <Dashboard /> },
    { titre: "Produit", path: "/Produit", icone: <InventoryIcon /> },
    { titre: "Vente", path: "/Vente", icone: <AddShoppingCartIcon /> },
    { titre: "Fournisseur", path: "/Fournisseur", icone: <Mail /> },
    { titre: "Approvisionnement", path: "/Approvisionnement", icone: <Inbox /> },
    { titre: "Catégorie", path: "/Categorie", icone: <CategoryIcon /> },
    { titre: "Utilisateur", path: "/Utilisateur", icone: <AccountBoxIcon /> },
  ];

  const [open, setOpen] = React.useState(true);
  const naviguer = useNavigate()
  const nomPrenom = localStorage.getItem('userName')
  console.log(nomPrenom)

  const seDeconnecter = () => {
    localStorage.clear()
    naviguer('/')
  }

  return (
    <Box sx={{ display: "flex" }}>
      {/* -------- APPBAR -------- */}
      <AppBar
        position="fixed"
        sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
      >
        <Toolbar sx={{ width: '100%', display: 'flex', flexDirection: 'row', flexWrap: 'nowrap' }}>
          {/* Bouton pour ouvrir le menu */}
          <IconButton
            color="inherit"
            onClick={() => setOpen(true)}
            sx={{ mr: 2 }}
          >
            <Menu />
          </IconButton>

          <Typography variant="h6" noWrap>
            Gestion de Stock
          </Typography>

        </Toolbar>
      </AppBar>

      {/* -------- SIDEBAR / DRAWER -------- */}
      <Drawer
        variant="persistent"
        anchor="left"
        open={open}
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
      >
        <Toolbar>
          {/* Bouton pour fermer */}
          <IconButton onClick={() => setOpen(false)}>
            <ChevronLeft />
          </IconButton>
        </Toolbar>

        <List>
          {lesLiens.map((lien, key) => (
            <Link
              key={key}
              to={lien.path}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <ListItem disablePadding>
                <ListItemButton>
                  <ListItemIcon>{lien.icone}</ListItemIcon>
                  <ListItemText primary={lien.titre} />
                </ListItemButton>
              </ListItem>
            </Link>
          ))}
        </List>
        <Box sx={{ height: '100%', display: 'flex', flexWrap: 'wrap', alignContent: 'end' }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignContent: 'end', width: '100%' }}>
            <Button variant="contained" color="primary" onClick={seDeconnecter} sx={{ margin: 'auto' }}>Déconnexion</Button>
          </Box>
        </Box>
      </Drawer>
    </Box>
  );
}


// import Box from "@mui/material/Box"
// import Typography from "@mui/material/Typography"
// import { useState } from "react"
// import { Link } from "react-router-dom"

// export default function Header() {

//   const [miniBar, setMiniBar] = useState(false)

//   const ouvrirSideBar = () => {
//     setMiniBar(false)
//   }
//   const fermerSideBar = () => {
//     setMiniBar(true)
//   }

//   return (
//     <>
//       <Box sx={{ height: "100vh" }}>
//         <Box sx={{ position: "fixed", backgroundColor: "blue", width: "100" }}>

//         </Box>
//         <Box>
//           <nav style={{ display: "flex", flexWrap: "wrap", flexDirection: "column" }}>
//             <Link>Dashboard</Link>
//             <Link>Produit</Link>
//             <Link>Vente</Link>
//             <Link>Fournisseur</Link>
//             <Link>Approvisionnement</Link>
//             <Link>Categorie</Link>
//             <Link>Utilisateur</Link>
//           </nav>
//         </Box>
//         <Box>

//         </Box>
//       </Box>
//     </>
//   )
// }
