import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import "./App.css";
import Header from "./components/header";
import Login from "./pages/Login";
import Produit from "./pages/Produit";
import Utilisateur from "./pages/Utilisateur";
import Box from "@mui/material/Box";

function Content() {
  const location = useLocation();
  return (
    <Box sx={{ display: "flex", mt: 6 }}>
      {location.pathname !== "/" && <Header />}
      <Box
        component="main"
        sx={{
          p: 3,
          width: location.pathname === "/" ? "100%" : "calc(100% - 300px)",
        }}
      >
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/Produit" element={<Produit />} />
          <Route path="/Utilisateur" element={<Utilisateur />} />
        </Routes>
      </Box>
    </Box>
  );
}

function App() {
  return (
    <Router>
      <Content />
    </Router>
  );
}

export default App;

// import * as React from 'react';
// import Button from '@mui/material/Button';
// import TextField from '@mui/material/TextField';
// import Dialog from '@mui/material/Dialog';
// import DialogActions from '@mui/material/DialogActions';
// import DialogContent from '@mui/material/DialogContent';
// import DialogContentText from '@mui/material/DialogContentText';
// import DialogTitle from '@mui/material/DialogTitle';

// export default function FormDialog() {
//   const [open, setOpen] = React.useState(false);

//   const handleClickOpen = () => {
//     setOpen(true);
//   };

//   const handleClose = () => {
//     setOpen(false);
//   };

//   const handleSubmit = (event) => {
//     event.preventDefault();
//     const formData = new FormData(event.currentTarget);
//     const formJson = Object.fromEntries(formData.entries());
//     const email = formJson.email;
//     console.log(email);
//     handleClose();
//   };

//   return (
//     <React.Fragment>
//       <Button variant="outlined" onClick={handleClickOpen}>
//         Open form dialog
//       </Button>
//       <Dialog open={open} onClose={handleClose}>
//         <DialogTitle>Subscribe</DialogTitle>
//         <DialogContent>
//           <DialogContentText>
//             To subscribe to this website, please enter your email address here. We
//             will send updates occasionally.
//           </DialogContentText>
//           <form onSubmit={handleSubmit} id="subscription-form">
//             <TextField
//               autoFocus
//               required
//               margin="dense"
//               id="name"
//               name="email"
//               label="Email Address"
//               type="email"
//               fullWidth
//               variant="standard"
//             />
//           </form>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleClose}>Cancel</Button>
//           <Button type="submit" form="subscription-form">
//             Subscribe
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </React.Fragment>
//   );
// }
