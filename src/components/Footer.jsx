import { Box, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: "primary.main", color: "white", py: 3, mt: 5 }}>
      <Typography align="center">© 2026 Ziad iPhone Store</Typography>
    </Box>
  );
}
