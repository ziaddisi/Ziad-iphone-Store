import { AppBar, Box, Button, Container, Toolbar, Typography } from "@mui/material";
import AppleIcon from "@mui/icons-material/Apple";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const linkStyle = ({ isActive }) => ({
  fontWeight: isActive ? 800 : 500,
  opacity: isActive ? 1 : 0.8,
});

export default function Navbar() {
  const { isLoggedIn, user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <AppBar position="sticky" color="inherit" elevation={1}>
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ gap: 2, flexWrap: "wrap", py: 1 }}>
          <AppleIcon />
          <Typography variant="h6" fontWeight={800} sx={{ mr: 2 }}>
            Ziad iPhone Store
          </Typography>

          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", flex: 1 }}>
            <Button component={NavLink} to="/" style={linkStyle}>Home</Button>
            <Button component={NavLink} to="/categories" style={linkStyle}>Categories</Button>
            <Button component={NavLink} to="/products" style={linkStyle}>Products</Button>
            <Button component={NavLink} to="/cart" style={linkStyle}>Cart</Button>
            <Button component={NavLink} to="/about" style={linkStyle}>About</Button>
            {isLoggedIn && <Button component={NavLink} to="/profile" style={linkStyle}>Profile</Button>}
            {isLoggedIn && <Button component={NavLink} to="/admin/orders" style={linkStyle}>Admin Orders</Button>}
          </Box>

          {isLoggedIn ? (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography variant="body2">{user?.email}</Typography>
              <Button variant="outlined" color="error" onClick={handleLogout}>Logout</Button>
            </Box>
          ) : (
            <Box sx={{ display: "flex", gap: 1 }}>
              <Button component={NavLink} to="/login">Login</Button>
              <Button component={NavLink} to="/register" variant="contained">Register</Button>
            </Box>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
}
