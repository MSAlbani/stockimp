import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import Link from "@mui/material/Link";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";


export default function Login() {

  // const [loginData, setLoginData] = useState({ login: "", password: "" })
  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    // Je definis le tableau qui contiendra les infos de connexion
    const loginData = { user: data.get("login"), password: data.get("password") }

    fetch("http://localhost/stockimp/src/backend/routes/api.php?route=login&action=seConnecter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // credentials: "",
      body: JSON.stringify(loginData)
    })
      .then((response) => response.json())
      .then((data) => {
        localStorage.setItem('userName', data.nomPrenom)
        localStorage.setItem('role', data.roleUtilisateur)
        localStorage.setItem('token', data.jwt)
        localStorage.setItem('message', data.message)
        alert(data.message)
        console.log(data)
      })
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          boxShadow: 3,
          borderRadius: 2,
          px: 4,
          py: 6,
          marginTop: 8,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Typography component="h1" color="primary" variant="h5">
          Authentification
        </Typography>
        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="login"
            label="Nom d'utilisateur"
            name="login"
            autoComplete="login"
            autoFocus
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="password"
            label="Password"
            type="password"
            id="password"
            autoComplete="current-password"
          />
          <FormControlLabel
            control={<Checkbox value="remember" color="primary" />}
            label="Remember me"
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Se Connecter
          </Button>
          <Grid container>
            <Grid>
              <Link href="#" variant="body2">
                Mot de passe oublié?
              </Link>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Container>
  );
}
