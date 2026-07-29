import { Container, Paper, Typography } from "@mui/material";
export default function About() {
  return <Container sx={{ py: 6 }}><Paper sx={{ p: 4 }}><Typography variant="h3" gutterBottom>About</Typography><Typography>This is a simple educational iPhone Store project made with React, Material UI, React Query and Axios.</Typography></Paper></Container>;
}
