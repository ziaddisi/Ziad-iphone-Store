import { Button, Container, Paper, Stack, Typography } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { Link } from "react-router-dom";

export default function Success() {
  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper sx={{ p: 5, textAlign: "center" }}>
        <Stack spacing={3} alignItems="center">
          <CheckCircleIcon color="success" sx={{ fontSize: 80 }} />
          <Typography variant="h3">Order Confirmed</Typography>
          <Typography>Your checkout request was sent successfully.</Typography>
          <Button component={Link} to="/products" variant="contained">Continue Shopping</Button>
        </Stack>
      </Paper>
    </Container>
  );
}
