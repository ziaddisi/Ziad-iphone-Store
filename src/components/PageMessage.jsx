import { Alert, Box, CircularProgress } from "@mui/material";

export default function PageMessage({ loading, error, empty }) {
  if (loading) return <Box sx={{ py: 5, textAlign: "center" }}><CircularProgress /></Box>;
  if (error) return <Alert severity="error">{error}</Alert>;
  if (empty) return <Alert severity="info">No data found.</Alert>;
  return null;
}
