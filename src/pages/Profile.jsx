import { Alert, Button, Container, Divider, Paper, Stack, TextField, Typography } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { changeEmail, changePassword } from "../api/profileApi";
import { getErrorMessage } from "../utils/dataHelpers";

export default function Profile() {
  const [newEmail, setNewEmail] = useState("");
  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });
  const emailMutation = useMutation({ mutationFn: () => changeEmail(newEmail) });
  const passwordMutation = useMutation({ mutationFn: () => changePassword(passwords.current, passwords.next, passwords.confirm) });

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h3" gutterBottom>Profile</Typography>
        <Stack component="form" spacing={2} onSubmit={(e) => { e.preventDefault(); emailMutation.mutate(); }}>
          <Typography variant="h5">Change Email</Typography>
          <TextField label="New Email" type="email" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} required />
          {emailMutation.isSuccess && <Alert severity="success">Email updated.</Alert>}
          {emailMutation.isError && <Alert severity="error">{getErrorMessage(emailMutation.error)}</Alert>}
          <Button type="submit" variant="contained">Change Email</Button>
        </Stack>
        <Divider sx={{ my: 4 }} />
        <Stack component="form" spacing={2} onSubmit={(e) => { e.preventDefault(); passwordMutation.mutate(); }}>
          <Typography variant="h5">Change Password</Typography>
          <TextField label="Current Password" type="password" required onChange={(e) => setPasswords({ ...passwords, current: e.target.value })} />
          <TextField label="New Password" type="password" required onChange={(e) => setPasswords({ ...passwords, next: e.target.value })} />
          <TextField label="Confirm New Password" type="password" required onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} />
          {passwordMutation.isSuccess && <Alert severity="success">Password updated.</Alert>}
          {passwordMutation.isError && <Alert severity="error">{getErrorMessage(passwordMutation.error)}</Alert>}
          <Button type="submit" variant="contained">Change Password</Button>
        </Stack>
      </Paper>
    </Container>
  );
}
