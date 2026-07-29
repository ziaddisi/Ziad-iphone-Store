import { Alert, Button, Container, Paper, Stack, TextField, Typography } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { loginUser } from "../api/authApi";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../utils/dataHelpers";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { saveLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const mutation = useMutation({
    mutationFn: () => loginUser(email, password),
    onSuccess: (data) => {
      saveLogin(data, email);
      navigate(location.state?.from || "/");
    },
  });

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Paper sx={{ p: 4 }}>
        <Stack component="form" spacing={3} onSubmit={(e) => { e.preventDefault(); mutation.mutate(); }}>
          <Typography variant="h3">Login</Typography>
          <TextField label="Email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <TextField label="Password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          {mutation.isError && <Alert severity="error">{getErrorMessage(mutation.error)}</Alert>}
          <Button type="submit" variant="contained" disabled={mutation.isPending}>Login</Button>
          <Button component={Link} to="/register">Create new account</Button>
        </Stack>
      </Paper>
    </Container>
  );
}
