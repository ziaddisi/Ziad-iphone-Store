import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <Box sx={{ bgcolor: "#111827", color: "white", py: { xs: 10, md: 16 } }}>
      <Container maxWidth="md">
        <Stack spacing={3} alignItems="center" textAlign="center">
          <Typography variant="h2" fontWeight={800}>iPhone Store</Typography>
          <Typography variant="h5">Simple React project with Material UI and a real API.</Typography>
          <Button component={Link} to="/products" variant="contained" color="secondary" size="large">
            Shop Now
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}
