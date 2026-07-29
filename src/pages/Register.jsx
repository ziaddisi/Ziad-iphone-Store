import { Alert, Button, Container, Paper, Stack, TextField, Typography } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../api/authApi";
import { getErrorMessage } from "../utils/dataHelpers";

export default function Register() {
  const [form, setForm] = useState({
    email: "",
    userName: "",
    fullName: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
  });
  const navigate = useNavigate();
  const mutation = useMutation({ mutationFn: () => registerUser(form), onSuccess: () => navigate("/login") });
  const change = (name) => (e) => setForm({ ...form, [name]: e.target.value });

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Paper sx={{ p: 4 }}>
        <Stack component="form" spacing={3} onSubmit={(e) => { e.preventDefault(); mutation.mutate(); }}>
          <Typography variant="h3">Register</Typography>
          <TextField label="User Name" required value={form.userName} onChange={change("userName")} />
          <TextField label="Email" type="email" required value={form.email} onChange={change("email")} />
          <TextField label="Full Name" required value={form.fullName} onChange={change("fullName")} />
          <TextField label="Phone Number" required value={form.phoneNumber} onChange={change("phoneNumber")} />
          <TextField label="Password" type="password" required value={form.password} onChange={change("password")} />
          <TextField label="Confirm Password" type="password" required value={form.confirmPassword} onChange={change("confirmPassword")} />
          {mutation.isError && <Alert severity="error">{getErrorMessage(mutation.error)}</Alert>}
          <Button type="submit" variant="contained" disabled={mutation.isPending}>Create Account</Button>
        </Stack>
      </Paper>
    </Container>
  );
}
